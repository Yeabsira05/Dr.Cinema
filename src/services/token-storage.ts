import * as SecureStore from "expo-secure-store";

// SecureStores uses the devices protected storage to save sensitive
// values, such as a login token , between app launches

// T he label used to find out tolen
const TOKEN_KEY = "dr-cinem-token";

// Save the token recieved from the server after a succesful login
export async function saveToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

// Read the saved token. Returns null if no token is stored.
// A stored token may still be expired or rejected by the server.
export async function loadToken(): Promise<string | null> {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

// Remove the saved token when the user logs out.
export async function deleteToken(): Promise<void> {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}
