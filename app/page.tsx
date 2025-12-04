"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Calendar, Users, Stethoscope, ClipboardList } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  const [stats, setStats] = useState({
    pacientes: 0,
    agendamentos: 0,
    medicos: 0,
    ocupacao: 0
  })

  useEffect(() => {
    const updateStats = () => {
      const pacientes = JSON.parse(localStorage.getItem('pacientes') || '[]')
      const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]')
      const medicos = JSON.parse(localStorage.getItem('medicos') || '[]')
      
      // Calcula taxa de ocupação baseada nos agendamentos
      const agendamentosConfirmados = agendamentos.filter(a => 
        a.status === 'Confirmado' || a.status === 'Agendado'
      ).length
      const capacidadeTotal = medicos.length * 8 // 8 slots por médico por dia
      const taxaOcupacao = capacidadeTotal > 0 
        ? Math.round((agendamentosConfirmados / capacidadeTotal) * 100)
        : 0
      
      setStats({
        pacientes: pacientes.length,
        agendamentos: agendamentos.length,
        medicos: medicos.length,
        ocupacao: Math.min(taxaOcupacao, 100) // Máximo 100%
      })
    }

    updateStats()
    const interval = setInterval(updateStats, 2000)
    return () => clearInterval(interval)
  }, [])
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <Stethoscope className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">Sistema Hospitalar</h1>
              <p className="text-xs text-muted-foreground">Usina Pernambucana de Inovação</p>
            </div>
          </div>
          <nav className="flex gap-4">
            <Button variant="ghost" asChild>
              <Link href="/pacientes">Pacientes</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/medicos">Médicos</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/agendamentos">Agendamentos</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-foreground text-balance">Sistema de Gestão Hospitalar</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Plataforma completa para gerenciamento de agendamentos, pacientes e profissionais de saúde do Complexo
              Hospitalar da Universidade de Pernambuco
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <Link href="/pacientes">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Pacientes</CardTitle>
                  <CardDescription>
                    Cadastro e gerenciamento completo de pacientes atendidos no complexo hospitalar
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">Gerenciar Pacientes</Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/medicos">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Stethoscope className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <CardTitle>Médicos</CardTitle>
                  <CardDescription>
                    Controle de profissionais, especialidades e disponibilidade de horários
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="secondary">
                    Gerenciar Médicos
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/agendamentos">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                    <Calendar className="h-6 w-6 text-chart-2" />
                  </div>
                  <CardTitle>Agendamentos</CardTitle>
                  <CardDescription>
                    Sistema inteligente de agendamento com lógica de prioridade e regulação
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-transparent" variant="outline">
                    Ver Agendamentos
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Card className="bg-muted/50 h-full">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4">
                  <ClipboardList className="h-6 w-6 text-chart-3" />
                </div>
                <CardTitle>Estatísticas</CardTitle>
                <CardDescription>Métricas e indicadores em tempo real do sistema hospitalar</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Pacientes Cadastrados</span>
                  <span className="font-semibold">{stats.pacientes}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Agendamentos Ativos</span>
                  <span className="font-semibold">{stats.agendamentos}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Médicos Disponíveis</span>
                  <span className="font-semibold">{stats.medicos}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Taxa de Ocupação</span>
                  <span className="font-semibold">{stats.ocupacao}%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
