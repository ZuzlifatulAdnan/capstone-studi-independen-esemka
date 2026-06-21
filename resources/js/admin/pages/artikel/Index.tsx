import ContentIndex from '../../components/ContentIndex';

interface Item {
    id: number;
    title: string;
    deskripsi: string;
    image: string;
    date: string | null;
    link: string | null;
}

export default function ArtikelIndex({ items }: { items: Item[] }) {
    return <ContentIndex resource="artikel" label="Artikel" items={items} />;
}
