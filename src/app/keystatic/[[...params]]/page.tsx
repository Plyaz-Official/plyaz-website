import { notFound } from 'next/navigation';
import LocalEditor from './editor';

export default function EditorPage() {
  if (process.env.NODE_ENV !== 'development') notFound();
  return <LocalEditor />;
}
