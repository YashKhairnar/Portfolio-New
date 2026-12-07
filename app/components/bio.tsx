import type { ReactNode } from "react";

export default function Bio({ children }: { children: ReactNode }) {
  return (
    <section className="bio" aria-labelledby="bio-heading">
      <h2 id="bio-heading">Bio</h2>

      <p>
        I’m an ML engineer and an M.S. Computer Science student at San José State
        University, graduating in May 2027. I enjoy working on language models, computer
        vision, reinforcement learning and world models. Recently I've hopped on to CUDA to
        make models run faster.
      </p>
      {children}
      <p>I’m looking for AI/ML and research engineering roles for 2027.</p>
    </section>
  );
}
