import { Navar } from '@/components';

export default function GeneralLayout({
 children
}: {
 children: React.ReactNode;
}) {
  return (
    <>
      <Navar />
      <main className="flex flex-col items-center p-24">
        <span className="text-lg">General Layout</span>
        {children}
      </main>
    </>
  );
}