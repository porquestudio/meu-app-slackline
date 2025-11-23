import { createClient } from '@supabase/supabase-js';
import type { Profile, Championship } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Authentication helpers
export const authHelpers = {
    async signUp(email: string, password: string, fullName: string, registrationNumber: string, birthDate: string) {
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
        });

        if (authError) throw authError;
        if (!authData.user) throw new Error('Failed to create user');

        // Create profile
        const { error: profileError } = await supabase
            .from('profiles')
            .insert({
                user_id: authData.user.id,
                full_name: fullName,
                registration_number: registrationNumber,
                birth_date: birthDate,
                modalities: [],
                is_instructor: false,
            });

        if (profileError) throw profileError;

        return authData;
    },

    async signIn(email: string, password: string) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;
        return data;
    },

    async signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    },

    async getCurrentUser() {
        const { data: { user } } = await supabase.auth.getUser();
        return user;
    },
};

// Profile helpers
export const profileHelpers = {
    async getProfile(userId: string): Promise<Profile | null> {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('user_id', userId)
            .single();

        if (error) throw error;
        return data;
    },

    async updateProfile(userId: string, updates: Partial<Profile>) {
        const { data, error } = await supabase
            .from('profiles')
            .update(updates)
            .eq('user_id', userId)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async uploadAvatar(userId: string, file: File): Promise<string> {
        const fileExt = file.name.split('.').pop();
        const fileName = `${userId}-${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('avatars')
            .upload(filePath, file, { upsert: true });

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
            .from('avatars')
            .getPublicUrl(filePath);

        return data.publicUrl;
    },
};

// Championship helpers
export const championshipHelpers = {
    async getChampionships(userId: string): Promise<Championship[]> {
        const { data, error } = await supabase
            .from('championships')
            .select('*')
            .eq('user_id', userId)
            .order('event_date', { ascending: false });

        if (error) throw error;
        return data || [];
    },

    async createChampionship(championship: Omit<Championship, 'id' | 'created_at'>) {
        const { data, error } = await supabase
            .from('championships')
            .insert(championship)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateChampionship(id: string, updates: Partial<Championship>) {
        const { data, error } = await supabase
            .from('championships')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async deleteChampionship(id: string) {
        const { error } = await supabase
            .from('championships')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    async getPodiumStats(userId: string) {
        const championships = await this.getChampionships(userId);

        const gold = championships.filter(c => c.placement === 1).length;
        const silver = championships.filter(c => c.placement === 2).length;
        const bronze = championships.filter(c => c.placement === 3).length;
        const total = championships.length;

        return { gold, silver, bronze, total };
    },
};
