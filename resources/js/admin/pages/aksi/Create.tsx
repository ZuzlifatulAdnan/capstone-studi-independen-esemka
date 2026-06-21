import { Head } from '@inertiajs/react';
import ContentForm from '../../components/ContentForm';

export default function AksiCreate() {
    return (
        <>
            <Head title="Tambah Aksi" />
            <ContentForm resource="aksi" label="Aksi" />
        </>
    );
}
