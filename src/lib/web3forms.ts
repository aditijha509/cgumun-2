const accessKey = import.meta.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
export const formsEnabled = Boolean(accessKey);

export async function submitForm(body: FormData) {
  if (!accessKey) throw new Error('Missing Web3Forms access key');
  body.set('access_key', accessKey);
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body,
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok || (await response.json()).success !== true) {
    throw new Error('Web3Forms submission failed');
  }
}
