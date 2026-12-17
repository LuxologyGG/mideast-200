// Instructor sign-in and site editing. These are the public pieces the pages use.
import React from 'react';

// Text an instructor can change. `k` is a stable key; children are the default text.
export function Editable({k, children, as: Tag = 'span', className}) {
  return <Tag className={className} data-edit-key={k}>{children}</Tag>;
}
// An instructor note slot. Renders nothing until an instructor adds a note.
export function Note({id}) { return null; }
// Global edit toolbar and text overrides. Mounted once in the app shell.
export function EditLayer() { return null; }
// #/instructor, #/instructor/setup?t=…, #/instructor/admin, #/instructor/history
export function InstructorPage({path = [], query = {}}) {
  return <section><h1>Instructor sign in</h1></section>;
}
