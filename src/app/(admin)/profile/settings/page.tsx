"use client";

import React, { useEffect } from 'react'
import PageTItle from '@/components/PageTItle'
import useProfile from '@/hooks/useProfile'
import { Spinner, Container } from 'react-bootstrap'
import EditProfileForm from './components/EditProfileForm'
import ManagerAssignment from './components/ManagerAssignment'
import { useAuthStore } from '@/store/auth.store'

const ProfileSettingsPage = () => {
    const { user, fetching, getProfile } = useProfile();
    const authenticatedUser = useAuthStore(state => state.user);

    useEffect(() => {
        if (authenticatedUser?.id) {
            getProfile(authenticatedUser.id);
        }
    }, [getProfile, authenticatedUser]);

    if (fetching && !user) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
                <Spinner animation="border" variant="primary" />
            </div>
        );
    }

    if (!user && !fetching) {
        return (
            <div className="text-center py-5 mt-5">
                <h4>Profile not found</h4>
                <p className="text-muted">Unable to load your profile details.</p>
            </div>
        )
    }

    return (
        <>
            <PageTItle title="PROFILE SETTINGS" />
            <Container fluid>
                <EditProfileForm user={user!} />
                {authenticatedUser?.role !== "TALENT_MANAGER" && authenticatedUser?.role !== "ADMIN" && authenticatedUser?.role !== "SUPER_ADMIN" && authenticatedUser?.role !== "CREATOR" && authenticatedUser?.role !== "UGC_CREATOR" && (
                    <ManagerAssignment user={user!} />
                )}
            </Container>
        </>
    )
}

export default ProfileSettingsPage
