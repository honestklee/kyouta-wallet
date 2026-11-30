import { NextRequest } from 'next/server';
import { parseNotification } from '@/modules/parser';
import { supabaseAdmin } from '@/lib/supabase/server';

interface WebhookPayload {
  app_name: string;
  title: string;
  body: string;
  secret_key: string;
}

export async function POST(request: NextRequest) {
  try {
    // 1. Parse request body
    let payload: WebhookPayload;
    try {
      payload = await request.json();
    } catch {
      return Response.json(
        { success: false, error: 'Invalid JSON body' },
        { status: 400 }
      );
    }

    // 2. Validate required fields
    if (!payload.app_name || !payload.body || !payload.secret_key) {
      return Response.json(
        {
          success: false,
          error: 'Missing required fields: app_name, body, secret_key',
        },
        { status: 400 }
      );
    }

    // 3. Validate secret key
    const webhookSecret = process.env.WEBHOOK_SECRET;
    if (!webhookSecret || payload.secret_key !== webhookSecret) {
      return Response.json(
        { success: false, error: 'Invalid secret key' },
        { status: 401 }
      );
    }

    // 4. Parse notification
    const parsed = parseNotification({
      app_name: payload.app_name,
      title: payload.title ?? '',
      body: payload.body,
    });

    if (!parsed) {
      return Response.json(
        {
          success: false,
          error: 'Unrecognized notification format',
          detail: {
            app_name: payload.app_name,
            title: payload.title,
            body: payload.body?.substring(0, 200),
          },
        },
        { status: 422 }
      );
    }

    // 5. Call RPC record_transaction
    const { data, error } = await supabaseAdmin.rpc('record_transaction', {
      p_wallet_name: parsed.wallet_name,
      p_target_wallet_name: parsed.target_wallet_name ?? null,
      p_category_name: parsed.category_name ?? null,
      p_amount: parsed.amount,
      p_type: parsed.type,
      p_description: parsed.description,
      p_raw_notification: `[${payload.app_name}] ${payload.title}: ${payload.body}`,
      p_source: 'auto',
      p_transaction_date: new Date().toISOString(),
    });

    if (error) {
      console.error('[Webhook] Supabase RPC error:', error);
      return Response.json(
        { success: false, error: 'Database error', detail: error.message },
        { status: 500 }
      );
    }

    // 6. Check RPC result
    const result = data as { success: boolean; error?: string; transaction_id?: string; new_balance?: number };

    if (!result.success) {
      return Response.json(
        { success: false, error: result.error ?? 'RPC failed' },
        { status: 500 }
      );
    }

    // 7. Success response
    return Response.json({
      success: true,
      data: {
        transaction_id: result.transaction_id,
        wallet: parsed.wallet_name,
        amount: parsed.amount,
        type: parsed.type,
        description: parsed.description,
        new_balance: result.new_balance,
      },
    });
  } catch (err) {
    console.error('[Webhook] Unexpected error:', err);
    return Response.json(
      {
        success: false,
        error: 'Internal server error',
        detail: err instanceof Error ? err.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
