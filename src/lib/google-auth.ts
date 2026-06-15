declare const google: any;

const CLIENT_ID = '785414634187-mts52ki9cgn4l8n3fq08s28hop175c08.apps.googleusercontent.com';
const SCOPES = 'openid email profile https://www.googleapis.com/auth/drive.file';

export function signInWithGoogle(): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const client = google.accounts.oauth2.initTokenClient({
        client_id: CLIENT_ID,
        scope: SCOPES,
        callback: (tokenResponse: any) => {
          if (tokenResponse && tokenResponse.access_token) {
            sessionStorage.setItem('weektick_token', tokenResponse.access_token);
            // Optionally, we could decode the ID token or fetch user info here
            resolve(tokenResponse.access_token);
          } else {
            reject(new Error('Auth failed'));
          }
        },
        error_callback: (error: any) => {
          reject(error);
        }
      });
      client.requestAccessToken();
    } catch (err) {
      reject(err);
    }
  });
}

export function signOut(): void {
  sessionStorage.removeItem('weektick_token');
  sessionStorage.removeItem('weektick_user');
  sessionStorage.removeItem('weektick_file_id');
  window.location.href = '/login';
}

export function getToken(): string | null {
  return typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('weektick_token') : null;
}

export function isSignedIn(): boolean {
  return !!getToken();
}

export function getUserInfo(): any {
  const userStr = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('weektick_user') : null;
  return userStr ? JSON.parse(userStr) : null;
}

export function fetchGoogleUserInfo(token: string): Promise<any> {
  return fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${token}` }
  })
  .then(res => res.json())
  .then(data => {
    sessionStorage.setItem('weektick_user', JSON.stringify(data));
    return data;
  });
}
