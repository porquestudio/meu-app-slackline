# Supabase Setup Guide

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in the details:
   - **Name**: AMS Athlete Platform
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose the closest to Brazil (South America)
5. Wait for the project to be created (~2 minutes)

## Step 2: Run the SQL Schema

1. In your Supabase project dashboard, go to **SQL Editor** (left sidebar)
2. Click "New Query"
3. Copy the entire contents of `supabase/schema.sql`
4. Paste it into the SQL editor
5. Click "Run" or press `Ctrl+Enter`
6. You should see success messages for all tables and policies

## Step 3: Configure Storage Bucket

1. Go to **Storage** in the left sidebar
2. Click "Create a new bucket"
3. Fill in:
   - **Name**: `avatars`
   - **Public bucket**: ✅ Enable (so photos are publicly accessible)
4. Click "Create bucket"

### Set Storage Policies

1. Click on the `avatars` bucket
2. Go to "Policies" tab
3. Click "New Policy"
4. Create three policies:

**Policy 1: Public Read Access**
- Policy name: `Avatar images are publicly accessible`
- Allowed operation: `SELECT`
- Target roles: `public`
- USING expression: `bucket_id = 'avatars'`

**Policy 2: Authenticated Upload**
- Policy name: `Users can upload their own avatar`
- Allowed operation: `INSERT`
- Target roles: `authenticated`
- WITH CHECK expression: `bucket_id = 'avatars'`

**Policy 3: Authenticated Update**
- Policy name: `Users can update their own avatar`
- Allowed operation: `UPDATE`
- Target roles: `authenticated`
- USING expression: `bucket_id = 'avatars'`

## Step 4: Enable Email Authentication

1. Go to **Authentication** > **Providers** in the left sidebar
2. Make sure **Email** is enabled (it should be by default)
3. Configure email settings if needed (or use Supabase's default)

## Step 5: Get API Credentials

1. Go to **Project Settings** (gear icon in left sidebar)
2. Click on **API** in the settings menu
3. You'll see two important values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGc...` (long string)

## Step 6: Configure Environment Variables

1. In your project root, create a `.env` file:

```bash
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

2. Replace the values with your actual credentials from Step 5

3. Add `.env` to your `.gitignore` file (should already be there)

## Step 7: Test the Connection

1. Run your development server:
```bash
npm run dev
```

2. Try to register a new user
3. Check the Supabase dashboard:
   - **Authentication** > **Users** - should show your new user
   - **Table Editor** > **profiles** - should show the auto-created profile

## Troubleshooting

### "Invalid API key" error
- Double-check your `.env` file has the correct values
- Make sure you're using `VITE_` prefix for Vite to recognize them
- Restart your dev server after changing `.env`

### Profile not created after signup
- Check the SQL schema was run successfully
- Verify RLS policies are enabled
- Check browser console for errors

### Photo upload fails
- Verify the `avatars` bucket exists
- Check storage policies are configured
- Ensure bucket is set to "public"

## Next Steps

Once everything is working:
1. ✅ Users can register and login
2. ✅ Profiles are automatically created
3. ✅ Photos can be uploaded
4. ✅ Championships can be added

You're ready to use the app! 🎉
