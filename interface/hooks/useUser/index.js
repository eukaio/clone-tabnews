const userStorageKey = "user";

export default function useUser() {
  async function fetchUser() {
    const response = await fetch("/api/v1/user");

    if (response.status !== 200) {
      return null;
    }

    const responseBody = await response.json();

    const cachedUserProperties = {
      id: responseBody.id,
      username: responseBody.username,
      features: responseBody.features,
    };
    localStorage.setItem(userStorageKey, JSON.stringify(cachedUserProperties));

    return responseBody;
  }

  return { fetchUser };
}
