import { Head } from '@inertiajs/react';
import ContentForm, { type ContentItem } from '../../components/ContentForm';

export default function ArtikelEdit({ item }: { item: ContentItem }) {
    return (
        <>
            <Head title="Edit Artikel" />
            <ContentForm resource="artikel" label="Artikel" item={item} />
        </>
    );
}
