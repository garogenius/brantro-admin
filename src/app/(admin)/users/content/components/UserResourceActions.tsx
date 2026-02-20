"use client";

import { useEffect, useState } from "react";
import { Button, Card, CardBody, Spinner, Badge } from "react-bootstrap";
import IconifyIcon from "@/components/wrappers/IconifyIcon";
import Link from "next/link";
import { TemplateAPI } from "@/lib/api/template.api";
import { LocationAPI } from "@/lib/api/location.api";
import { CreativeAPI } from "@/lib/api/creative.api";
import { AdSlotAPI } from "@/lib/api/ad-slot.api";

interface UserResourceActionsProps {
    userId: number;
}

const UserResourceActions = ({ userId }: UserResourceActionsProps) => {
    const [counts, setCounts] = useState({
        templates: 0,
        billboards: 0,
        walls: 0,
        screens: 0,
        creatives: 0,
        adSlots: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCounts = async () => {
            try {
                setLoading(true);
                const [templatesRes, billboardsRes, wallsRes, screensRes, creativesRes, adSlotsRes] = await Promise.all([
                    TemplateAPI.listByUserId({ userId, limit: 1 }),
                    LocationAPI.list({ userId, type: 'BILLBOARD', limit: 1 }),
                    LocationAPI.list({ userId, type: 'WALL', limit: 1 }),
                    LocationAPI.list({ userId, type: 'SCREEN', limit: 1 }),
                    CreativeAPI.list({ filter: { userId }, limit: 1 } as any),
                    AdSlotAPI.list({ userId, limit: 1 })
                ]);

                setCounts({
                    templates: (templatesRes?.payload as any)?.totalElements || (templatesRes?.payload as any)?.page?.length || 0,
                    billboards: (billboardsRes?.payload as any)?.totalElements || (billboardsRes?.payload as any)?.page?.length || 0,
                    walls: (wallsRes?.payload as any)?.totalElements || (wallsRes?.payload as any)?.page?.length || 0,
                    screens: (screensRes?.payload as any)?.totalElements || (screensRes?.payload as any)?.page?.length || 0,
                    creatives: (creativesRes?.payload as any)?.totalElements || (creativesRes?.payload as any)?.page?.length || 0,
                    adSlots: (adSlotsRes?.payload as any)?.totalElements || (adSlotsRes?.payload as any)?.page?.length || 0,
                });
            } catch (err) {
                console.error("Failed to fetch resource counts", err);
            } finally {
                setLoading(false);
            }
        };

        if (userId) fetchCounts();
    }, [userId]);

    if (loading) return (
        <div className="py-3 text-center">
            <Spinner animation="grow" size="sm" variant="primary" />
        </div>
    );

    const actions = [
        { label: "User Templates", icon: "solar:palet-2-bold-duotone", count: counts.templates, href: `/templates?userId=${userId}` },
        { label: "User Billboards", icon: "solar:billboard-bold-duotone", count: counts.billboards, href: `/locations?type=BILLBOARD&userId=${userId}` },
        { label: "User Walls", icon: "solar:wall-bold-duotone", count: counts.walls, href: `/locations?type=WALL&userId=${userId}` },
        { label: "User Screens", icon: "solar:monitor-bold-duotone", count: counts.screens, href: `/locations?type=SCREEN&userId=${userId}` },
        { label: "User Creatives", icon: "solar:clapperboard-edit-bold-duotone", count: counts.creatives, href: `/creatives?userId=${userId}` },
        { label: "User Ad Slots", icon: "solar:layers-bold-duotone", count: counts.adSlots, href: `/ads-slots?userId=${userId}` },
    ].filter(a => a.count > 0);

    if (actions.length === 0) return null;

    return (
        <Card className="border-0 shadow-sm mb-3">
            <CardBody>
                <h5 className="card-title mb-3 d-flex align-items-center gap-2">
                    <IconifyIcon icon="solar:folder-with-files-bold-duotone" className="text-primary" />
                    User Assets & Resources
                </h5>
                <div className="d-flex flex-wrap gap-2">
                    {actions.map((action, idx) => (
                        <Link key={idx} href={action.href} passHref>
                            <Button variant="outline-primary" className="d-flex align-items-center gap-2 py-2">
                                <IconifyIcon icon={action.icon} className="fs-18" />
                                <span>{action.label}</span>
                                <Badge bg="primary" className="ms-1">{action.count > 10 ? '10+' : action.count}</Badge>
                            </Button>
                        </Link>
                    ))}
                </div>
            </CardBody>
        </Card>
    );
};

export default UserResourceActions;
