"use client";

import { useState } from "react";
import type { ReleaseGroup } from "@/components/Card";
import Card from "@/components/Card";
import Modal from "@/components/Modal";
import data from "./data.json";

export default function Reamp2026() {
  const [selected, setSelected] = useState<ReleaseGroup | null>(null);

  function cards(xs: ReleaseGroup[]) {
    return (
      <div className="flex justify-around content-center flex-wrap">
        {xs.map((item) => (
          <Card key={item.id} item={item} setSelected={setSelected} />
        ))}
      </div>
    );
  }

  return (
    <>
      <h1>2026 Reamp 📀</h1>

      <h2>Top 12 Albums of 2026</h2>

      {cards(data.top12)}

      <h2>S/o to These!</h2>

      {cards(data.shoutouts)}

      <h2>Top 10 Rotations</h2>

      {cards(data.rotations)}

      <h2>Disappointed :(</h2>

      {cards(data.disappointed)}

      <Modal selected={selected} onClose={() => setSelected(null)} />
    </>
  );
}
