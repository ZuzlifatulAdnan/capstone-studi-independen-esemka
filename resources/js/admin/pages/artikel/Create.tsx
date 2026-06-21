import { Head } from '@inertiajs/react';
import ContentForm from '../../components/ContentForm';

export default function ArtikelCreate() {
    return (
        <>
            <Head title="Tambah Artikel" />
            <ContentForm resource="artikel" label="Artikel" />
        </>
    );
}
