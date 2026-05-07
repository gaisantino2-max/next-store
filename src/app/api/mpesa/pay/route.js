import { NextResponse } from 'next/server';
import axios from 'axios';

const CONSUMER_KEY = process.env.MPESA_CONSUMER_KEY;
const CONSUMER_SECRET = process.env.MPESA_CONSUMER_SECRET;
const SHORTCODE = process.env.MPESA_SHORTCODE;
const PASSKEY = process.env.MPESA_PASSKEY;
const CALLBACK_BASE_URL = process.env.CALLBACK_BASE_URL?.replace(/\/+$/, '');
const CALLBACK_URL = CALLBACK_BASE_URL ? `${CALLBACK_BASE_URL}/api/mpesa/callback` : null;

function getTimestamp() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  return `${year}${month}${day}${hours}${minutes}${seconds}`;
}

function getPassword(timestamp) {
  const str = SHORTCODE + PASSKEY + timestamp;
  let buffer = Buffer.from(str, 'utf-8');
  return buffer.toString('base64');
}

function normalizePhone(phone) {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('254')) return digits;
  if (digits.startsWith('0')) return digits.replace(/^0+/, '254');
  return `254${digits}`;
}

async function getAccessToken() {
  const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString('base64');
  const response = await axios.get(
    'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
    { headers: { Authorization: `Basic ${auth}` } }
  );
  return response.data.access_token;
}

export async function POST(request) {
  try {
    const { phone, amount, orderId } = await request.json();

      if (!CALLBACK_URL) {
      return NextResponse.json(
        {
          error:
            'CALLBACK_BASE_URL is required and must point to a public URL accessible by the M-Pesa sandbox'
        },
        { status: 500 }
      );
    }

    if (CALLBACK_BASE_URL?.startsWith('http://localhost') || CALLBACK_BASE_URL?.startsWith('http://127.0.0.1')) {
      return NextResponse.json(
        {
          error:
            'CALLBACK_BASE_URL cannot be localhost for M-Pesa sandbox requests. Use a public HTTPS endpoint or a tunnel service.'
        },
        { status: 400 }
      );
    }

    if (!phone || !amount) {
      return NextResponse.json(
        { error: 'Phone and amount are required' },
        { status: 400 }
      );
    }

    const cleanedPhone = normalizePhone(phone);
    const timestamp = getTimestamp();
    const password = getPassword(timestamp);
    const token = await getAccessToken();

    const payload = {
      BusinessShortCode: SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: Math.round(amount),
      PartyA: cleanedPhone,
      PartyB: SHORTCODE,
      PhoneNumber: cleanedPhone,
      CallBackURL: CALLBACK_URL,
      AccountReference: orderId || 'Order',
      TransactionDesc: 'Payment for store order'
    };

    const response = await axios.post(
      'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
      payload,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    return NextResponse.json(response.data);
  } catch (error) {
    console.error('M-Pesa payment error:', error.response?.data || error.message);
    return NextResponse.json(
      { error: 'Payment failed', details: error.response?.data || error.message },
      { status: 500 }
    );
  }
}
