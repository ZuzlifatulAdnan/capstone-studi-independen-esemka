import { Head } from '@inertiajs/react';
import UserForm from '../../components/UserForm';

export default function UserCreate({ roles }: { roles: string[] }) {
    return (
        <>
            <Head title="Tambah Pengguna" />
            <UserForm roles={roles} />
        </>
    );
}
