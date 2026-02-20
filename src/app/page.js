"use client";

import Container from "@/app/components/ui/container";
import Section from "@/app/components/ui/section";
import Title from "@/app/components/ui/title";
import Badge from "@/app/components/ui/statCard";
import Divider from "@/app/components/ui/divider";
import StatCard from "@/app/components/ui/statCard";
import PasswordField from "@/app/components/ui/passwordFiel";
import Navbar from "@/app/components/layout/navbar";
export default function Home() {
  return (
    <div className="min-h-screen bg-blue-900 p-10 space-y-10">

      {/* NAVBAR */}
      <div>
        <h2 className="font-bold mb-2">Navbar:</h2>
        <Navbar />
      </div>

      {/* CONTAINER */}
      <div>
        <h2 className="font-bold mb-2">Container:</h2>
        <Container>
          <p>Conteúdo dentro do Container</p>
        </Container>
      </div>

      {/* SECTION */}
      <div>
        <h2 className="font-bold mb-2">Section:</h2>
        <Section>
          <p>Conteúdo dentro da Section</p>
        </Section>
      </div>

      {/* TITLE */}
      <div>
        <h2 className="font-bold mb-2">Title:</h2>
        <Title>Título de Exemplo</Title>
      </div>

      {/* BADGE */}
      <div>
        <h2 className="font-bold mb-2">Badge:</h2>
        <div className="flex gap-4">
          <Badge color="green">Forte</Badge>
          <Badge color="yellow">Média</Badge>
          <Badge color="red">Fraca</Badge>
        </div>
      </div>

      {/* DIVIDER */}
      <div>
        <h2 className="font-bold mb-2">Divider:</h2>
        <Divider />
      </div>

      {/* STAT CARD */}
      <div>
        <h2 className="font-bold mb-2">StatCard:</h2>
        <StatCard label="Total de Senhas" value="32" />
      </div>

      {/* PASSWORD FIELD */}
      <div>
        <h2 className="font-bold mb-2">PasswordField:</h2>
        <PasswordField value="minhaSenhaUltraSegura123" />
      </div>

    </div>
  );
}