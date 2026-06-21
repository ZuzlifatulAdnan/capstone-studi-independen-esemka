import { Head } from '@inertiajs/react';
import UserForm, { type UserItem } from '../../components/UserForm';

export default function UserEdit({ item, roles }: { item: UserItem; roles: string[] }) {
    return (
        <>
            <Head title="Edit Pengguna" />
            <UserForm item={item} roles={roles} />
        </>
    );
}
