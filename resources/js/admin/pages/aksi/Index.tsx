import ContentIndex from '../../components/ContentIndex';

interface Item {
    id: number;
    title: string;
    deskripsi: string;
    image: string;
    date: string | null;
    link: string | null;
}

export default function AksiIndex({ items }: { items: Item[] }) {
    return <ContentIndex resource="aksi" label="Aksi Lingkungan" items={items} />;
}
