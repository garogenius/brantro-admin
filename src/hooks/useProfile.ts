"use client";

import { useCallback, useState } from "react";
import { UserAPI } from "@/lib/api/user.api";
import { FileAPI } from "@/lib/api/file.api";
import { UserModel } from "@/types/user.model";
import { toast } from "react-toastify";
import { useAuthStore } from "@/store/auth.store";

export default function useProfile() {
    const [user, setUser] = useState<UserModel | null>(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);


    const getProfile = useCallback(async (id?: number) => {
        try {
            setFetching(true);
            let response;
            if (id) {
               response = await UserAPI.detail(id);
            } else {
               response = await UserAPI.me();
            }
            
            if (response.success) {
                const u = response.payload as UserModel;
                setUser(u);
                if (!id) {
                    useAuthStore.getState().setUser(u);
                }
            } else {
                toast.error(response.message || "Failed to load profile");
            }
        } catch (err: any) {
            console.error("Profile fetch error:", err.message);
            toast.error("An error occurred while fetching profile data");
        } finally {
            setFetching(false);
        }
    }, []);

    const updateProfile = useCallback(async (id: number, values: any) => {
        try {
            setLoading(true);
            const { avatarFile, coverFile, ...data } = values;

            if (avatarFile instanceof File) {
                const uploadRes = await FileAPI.uploadSingle(avatarFile, { prefix: "user-avatar" });
                data.avatarUrl = uploadRes.s3Key;
            }

            if (coverFile instanceof File) {
                const uploadRes = await FileAPI.uploadSingle(coverFile, { prefix: "user-cover" });
                data.coverUrl = uploadRes.s3Key;
            }

            const response = await UserAPI.update(id, data);
            if (response.success) {
                toast.success("Profile updated successfully");
                await getProfile(id);
                return true;
            } else {
                toast.error(response.message || "Failed to update profile");
                return false;
            }
        } catch (err: any) {
            toast.error(err.message || "Something went wrong");
            return false;
        } finally {
            setLoading(false);
        }
    }, [getProfile]);

    return {
        user,
        loading,
        fetching,
        getProfile,
        updateProfile,
    };
}
