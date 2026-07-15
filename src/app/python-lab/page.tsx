import type { Metadata } from "next";
import { PythonEditorView } from "@/features/practice/components/python-editor-view";

export const metadata: Metadata = { title: "Python Lab" };

export default function Page() {
  return <PythonEditorView />;
}
