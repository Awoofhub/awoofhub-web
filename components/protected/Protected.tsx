"use client"
import { useUser } from '@/features/user/useUser';
import { usePathname, useRouter } from 'next/navigation';
import { ReactNode, useEffect } from 'react';
import Loading from '../loading/Loading';

export type ProtectedProps = {
    children: ReactNode;
};

export default function Protected({ children }: ProtectedProps) {
    const router = useRouter();
    const pathname = usePathname();
    const user = useUser();

    const role = user.data?.role;
    const isAllowed = role === "user" || role === "staff";

    useEffect(() => {
        if (!user.isLoading && !isAllowed) {
            router.replace(`/login?redirect=${pathname}`);
        }
    }, [user.data, user.isLoading, pathname, router]);


    if (user.isLoading) {
        return <Loading />;
    }

    if (!isAllowed) {
        return null;
    }

    return <>{children}</>;
};