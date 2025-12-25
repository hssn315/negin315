
# Negin Azadi Management App

Luxury Management Portal for Negin Azadi Health Center.

## Installation on Easypanel

1. Create a new Service in Easypanel.
2. Select **Git** as the source.
3. Link your repository.
4. Set the **Build Method** to `Docker` (it will use the provided Dockerfile).
5. Add the following Environment Variables in the **Environment** tab:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
   - `API_KEY` (Your Google Gemini API Key)
6. Deploy!
