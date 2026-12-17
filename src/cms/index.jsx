// Instructor sign-in and site editing. These are the public pieces the pages use.
import React from 'react';

// Text an instructor can change. `k` is a stable key; children are the default text.
export function Editable({k, children, as: Tag = 'span', className}) {
  return <Tag className={className} data-edit-key={k}>{children}</Tag>;
}
// An instructor note slot. Renders nothing until an instructor adds a note.
export function Note() { return null; }
// Global edit toolbar and text overrides. Mounted once in the app shell.
export function EditLayer() { return null; }
// #/instructor
export function InstructorPage() {
  return <section className="about">
    <header className="mode-head"><div><p className="eyebrow">Instructors</p><h1>Instructor sign in</h1>
      <p className="muted lede">Instructor accounts for editing this site are being set up. Check back soon.</p></div></header>
  </section>;
}
