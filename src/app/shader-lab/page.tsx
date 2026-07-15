import type { Metadata } from "next";
import { ShaderEditorView } from "@/features/practice/components/shader-editor-view";

export const metadata: Metadata = { title: "Shader Lab" };

export default function Page() {
  return <ShaderEditorView />;
}
