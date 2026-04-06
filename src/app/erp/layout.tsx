import Sidebar from '@/components/layout/Sidebar';

export default function ERPLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ 
        flex: 1, 
        marginLeft: '300px', // Matches sidebar width + margin
        padding: '2rem 2rem 2rem 0',
        minHeight: '100vh'
      }}>
        {children}
      </main>
    </div>
  );
}
