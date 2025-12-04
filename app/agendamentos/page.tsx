"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Search, Pencil, Trash2, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

type Agendamento = {
  id: number
  paciente: string
  medico: string
  especialidade: string
  data: string
  horario: string
  status: "Agendado" | "Confirmado" | "Cancelado" | "Concluído"
  prioridade: "Normal" | "Urgente" | "Emergência"
  observacoes: string
}

const agendamentosIniciais: Agendamento[] = [
  {
    id: 1,
    paciente: "Maria Silva Santos",
    medico: "Dr. Carlos Eduardo Mendes",
    especialidade: "Cardiologia",
    data: "2025-12-05",
    horario: "09:00",
    status: "Confirmado",
    prioridade: "Normal",
    observacoes: "Consulta de rotina",
  },
  {
    id: 2,
    paciente: "João Pedro Oliveira",
    medico: "Dra. Ana Paula Costa",
    especialidade: "Pediatria",
    data: "2025-12-05",
    horario: "14:30",
    status: "Agendado",
    prioridade: "Urgente",
    observacoes: "Febre alta há 2 dias",
  },
]

export default function AgendamentosPage() {
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>(() => {
    if (typeof window !== 'undefined') {
      const savedAgendamentos = localStorage.getItem('agendamentos')
      if (savedAgendamentos) {
        return JSON.parse(savedAgendamentos)
      } else {
        localStorage.setItem('agendamentos', JSON.stringify(agendamentosIniciais))
        return agendamentosIniciais
      }
    }
    return agendamentosIniciais
  })

  useEffect(() => {
    localStorage.setItem('agendamentos', JSON.stringify(agendamentos))
  }, [agendamentos])
  const [busca, setBusca] = useState("")
  const [dialogAberto, setDialogAberto] = useState(false)
  const [agendamentoEditando, setAgendamentoEditando] = useState<Agendamento | null>(null)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    paciente: "",
    medico: "",
    especialidade: "",
    data: "",
    horario: "",
    status: "Agendado" as const,
    prioridade: "Normal" as const,
    observacoes: "",
  })

  const agendamentosFiltrados = agendamentos.filter(
    (a) =>
      a.paciente.toLowerCase().includes(busca.toLowerCase()) ||
      a.medico.toLowerCase().includes(busca.toLowerCase()) ||
      a.especialidade.toLowerCase().includes(busca.toLowerCase()),
  )

  const resetForm = () => {
    setFormData({
      paciente: "",
      medico: "",
      especialidade: "",
      data: "",
      horario: "",
      status: "Agendado",
      prioridade: "Normal",
      observacoes: "",
    })
    setAgendamentoEditando(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (agendamentoEditando) {
      setAgendamentos(agendamentos.map((a) => (a.id === agendamentoEditando.id ? { ...formData, id: a.id } : a)))
      toast({
        title: "Agendamento atualizado",
        description: "Os dados do agendamento foram atualizados com sucesso.",
      })
    } else {
      const novoAgendamento: Agendamento = {
        ...formData,
        id: Math.max(...agendamentos.map((a) => a.id), 0) + 1,
      }
      setAgendamentos([...agendamentos, novoAgendamento])
      toast({
        title: "Agendamento criado",
        description: "Novo agendamento adicionado ao sistema.",
      })
    }

    setDialogAberto(false)
    resetForm()
  }

  const handleEditar = (agendamento: Agendamento) => {
    setAgendamentoEditando(agendamento)
    setFormData({
      paciente: agendamento.paciente,
      medico: agendamento.medico,
      especialidade: agendamento.especialidade,
      data: agendamento.data,
      horario: agendamento.horario,
      status: agendamento.status,
      prioridade: agendamento.prioridade,
      observacoes: agendamento.observacoes,
    })
    setDialogAberto(true)
  }

  const handleExcluir = (id: number) => {
    setAgendamentos(agendamentos.filter((a) => a.id !== id))
    toast({
      title: "Agendamento cancelado",
      description: "O agendamento foi removido do sistema.",
      variant: "destructive",
    })
  }

  const getStatusColor = (status: string) => {
    const colors = {
      Agendado: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
      Confirmado: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
      Cancelado: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
      Concluído: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300",
    }
    return colors[status as keyof typeof colors] || ""
  }

  const getPrioridadeColor = (prioridade: string) => {
    const colors = {
      Normal: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300",
      Urgente: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
      Emergência: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    }
    return colors[prioridade as keyof typeof colors] || ""
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Gestão de Agendamentos</h1>
              <p className="text-sm text-muted-foreground">Controle de consultas e procedimentos</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por paciente, médico ou especialidade..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="pl-10"
              />
            </div>

            <Dialog
              open={dialogAberto}
              onOpenChange={(open) => {
                setDialogAberto(open)
                if (!open) resetForm()
              }}
            >
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Agendamento
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{agendamentoEditando ? "Editar Agendamento" : "Novo Agendamento"}</DialogTitle>
                  <DialogDescription>
                    {agendamentoEditando ? "Atualize os dados do agendamento" : "Preencha os dados do novo agendamento"}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="paciente">Paciente</Label>
                        <Input
                          id="paciente"
                          value={formData.paciente}
                          onChange={(e) => setFormData({ ...formData, paciente: e.target.value })}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="medico">Médico</Label>
                        <Input
                          id="medico"
                          value={formData.medico}
                          onChange={(e) => setFormData({ ...formData, medico: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="especialidade">Especialidade</Label>
                      <Input
                        id="especialidade"
                        value={formData.especialidade}
                        onChange={(e) => setFormData({ ...formData, especialidade: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="data">Data</Label>
                        <Input
                          id="data"
                          type="date"
                          value={formData.data}
                          onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="horario">Horário</Label>
                        <Input
                          id="horario"
                          type="time"
                          value={formData.horario}
                          onChange={(e) => setFormData({ ...formData, horario: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="status">Status</Label>
                        <Select
                          value={formData.status}
                          onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Agendado">Agendado</SelectItem>
                            <SelectItem value="Confirmado">Confirmado</SelectItem>
                            <SelectItem value="Cancelado">Cancelado</SelectItem>
                            <SelectItem value="Concluído">Concluído</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="prioridade">Prioridade</Label>
                        <Select
                          value={formData.prioridade}
                          onValueChange={(value: any) => setFormData({ ...formData, prioridade: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Normal">Normal</SelectItem>
                            <SelectItem value="Urgente">Urgente</SelectItem>
                            <SelectItem value="Emergência">Emergência</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="observacoes">Observações</Label>
                      <Input
                        id="observacoes"
                        value={formData.observacoes}
                        onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setDialogAberto(false)}>
                      Cancelar
                    </Button>
                    <Button type="submit">{agendamentoEditando ? "Atualizar" : "Criar"}</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {agendamentosFiltrados.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Nenhum agendamento encontrado</p>
                </CardContent>
              </Card>
            ) : (
              agendamentosFiltrados.map((agendamento) => (
                <Card key={agendamento.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <CardTitle className="text-xl">{agendamento.paciente}</CardTitle>
                          <Badge className={getStatusColor(agendamento.status)}>{agendamento.status}</Badge>
                          <Badge className={getPrioridadeColor(agendamento.prioridade)}>{agendamento.prioridade}</Badge>
                        </div>
                        <CardDescription>
                          {agendamento.especialidade} - {agendamento.medico}
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="icon" onClick={() => handleEditar(agendamento)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => handleExcluir(agendamento.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <span className="text-muted-foreground">Data:</span>
                          <p className="font-medium">{new Date(agendamento.data).toLocaleDateString("pt-BR")}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <span className="text-muted-foreground">Horário:</span>
                          <p className="font-medium">{agendamento.horario}</p>
                        </div>
                      </div>
                      {agendamento.observacoes && (
                        <div className="sm:col-span-2">
                          <span className="text-muted-foreground">Observações:</span>
                          <p className="font-medium">{agendamento.observacoes}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
