import client from './client';

export const downloadCsv = async (): Promise<void> => {
  const { data } = await client.get('/api/export/csv', { responseType: 'blob' });
  const url = URL.createObjectURL(data as Blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'health-data.csv';
  anchor.click();
  URL.revokeObjectURL(url);
};
