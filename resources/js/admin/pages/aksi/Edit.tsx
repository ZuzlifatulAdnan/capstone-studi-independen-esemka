import { Head } from '@inertiajs/react';
import ContentForm, { type ContentItem } from '../../components/ContentForm';

export default function AksiEdit({ item }: { item: ContentItem }) {
    return (
        <>
            <Head title="Edit Aksi" />
            <ContentForm resource="aksi" label="Aksi" item={item} />
        </>
    );
}
