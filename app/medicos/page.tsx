"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Search, Pencil, Trash2, Stethoscope } from "lucide-react"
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

type Medico = {
  id: number
  nome: string
  crm: string
  especialidade: string
  telefone: string
  email: string
  disponibilidade: string
}

const medicosIniciais: Medico[] = [
  {
    id: 1,
    nome: "Dr. Carlos Eduardo Mendes",
    crm: "CRM/PE 12345",
    especialidade: "Cardiologia",
    telefone: "(81) 99999-1111",
    email: "carlos.mendes@hospital.com",
    disponibilidade: "Segunda a Sexta, 8h-12h",
  },
  {
    id: 2,
    nome: "Dra. Ana Paula Costa",
    crm: "CRM/PE 54321",
    especialidade: "Pediatria",
    telefone: "(81) 99999-2222",
    email: "ana.costa@hospital.com",
    disponibilidade: "Terça a Sábado, 14h-18h",
  },
]

const especialidades = [
  "Cardiologia",
  "Pediatria",
  "Ortopedia",
  "Neurologia",
  "Ginecologia",
  "Dermatologia",
  "Oftalmologia",
  "Psiquiatria",
]

export default function MedicosPage() {
  const [medicos, setMedicos] = useState<Medico[]>(() => {
    if (typeof window !== 'undefined') {
      const savedMedicos = localStorage.getItem('medicos')
      if (savedMedicos) {
        return JSON.parse(savedMedicos)
      } else {
        localStorage.setItem('medicos', JSON.stringify(medicosIniciais))
        return medicosIniciais
      }
    }
    return medicosIniciais
  })

  useEffect(() => {
    localStorage.setItem('medicos', JSON.stringify(medicos))
  }, [medicos])
  const [busca, setBusca] = useState("")
  const [dialogAberto, setDialogAberto] = useState(false)
  const [medicoEditando, setMedicoEditando] = useState<Medico | null>(null)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    nome: "",
    crm: "",
    especialidade: "",
    telefone: "",
    email: "",
    disponibilidade: "",
  })

  const medicosFiltrados = medicos.filter(
    (m) =>
      m.nome.toLowerCase().includes(busca.toLowerCase()) ||
      m.especialidade.toLowerCase().includes(busca.toLowerCase()) ||
      m.crm.includes(busca),
  )

  const resetForm = () => {
    setFormData({
      nome: "",
      crm: "",
      especialidade: "",
      telefone: "",
      email: "",
      disponibilidade: "",
    })
    setMedicoEditando(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (medicoEditando) {
      setMedicos(medicos.map((m) => (m.id === medicoEditando.id ? { ...formData, id: m.id } : m)))
      toast({
        title: "Médico atualizado",
        description: "Os dados do médico foram atualizados com sucesso.",
      })
    } else {
      const novoMedico: Medico = {
        ...formData,
        id: Math.max(...medicos.map((m) => m.id), 0) + 1,
      }
      setMedicos([...medicos, novoMedico])
      toast({
        title: "Médico cadastrado",
        description: "Novo médico adicionado ao sistema.",
      })
    }

    setDialogAberto(false)
    resetForm()
  }

  const handleEditar = (medico: Medico) => {
    setMedicoEditando(medico)
    setFormData({
      nome: medico.nome,
      crm: medico.crm,
      especialidade: medico.especialidade,
      telefone: medico.telefone,
      email: medico.email,
      disponibilidade: medico.disponibilidade,
    })
    setDialogAberto(true)
  }

  const handleExcluir = (id: number) => {
    setMedicos(medicos.filter((m) => m.id !== id))
    toast({
      title: "Médico removido",
      description: "O médico foi removido do sistema.",
      variant: "destructive",
    })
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
              <h1 className="text-2xl font-bold text-foreground">Gestão de Médicos</h1>
              <p className="text-sm text-muted-foreground">Controle de profissionais e especialidades</p>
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
                placeholder="Buscar por nome, CRM ou especialidade..."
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
                  Novo Médico
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{medicoEditando ? "Editar Médico" : "Novo Médico"}</DialogTitle>
                  <DialogDescription>
                    {medicoEditando ? "Atualize os dados do médico" : "Preencha os dados do novo médico"}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="nome">Nome Completo</Label>
                      <Input
                        id="nome"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="crm">CRM</Label>
                        <Input
                          id="crm"
                          value={formData.crm}
                          onChange={(e) => setFormData({ ...formData, crm: e.target.value })}
                          placeholder="CRM/PE 00000"
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="especialidade">Especialidade</Label>
                        <Select
                          value={formData.especialidade}
                          onValueChange={(value) => setFormData({ ...formData, especialidade: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione" />
                          </SelectTrigger>
                          <SelectContent>
                            {especialidades.map((esp) => (
                              <SelectItem key={esp} value={esp}>
                                {esp}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="telefone">Telefone</Label>
                        <Input
                          id="telefone"
                          value={formData.telefone}
                          onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, '')
                            if (value.length > 11) return
                            if (value.length === 11) {
                              value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
                            } else if (value.length >= 7) {
                              value = value.replace(/(\d{2})(\d{4,5})(\d{0,4})/, '($1) $2-$3')
                            } else if (value.length >= 3) {
                              value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2')
                            }
                            setFormData({ ...formData, telefone: value })
                          }}
                          placeholder="(00) 00000-0000"
                          maxLength={15}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">E-mail</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="disponibilidade">Disponibilidade</Label>
                      <Input
                        id="disponibilidade"
                        value={formData.disponibilidade}
                        onChange={(e) => setFormData({ ...formData, disponibilidade: e.target.value })}
                        placeholder="Ex: Segunda a Sexta, 8h-12h"
                        required
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setDialogAberto(false)}>
                      Cancelar
                    </Button>
                    <Button type="submit">{medicoEditando ? "Atualizar" : "Cadastrar"}</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {medicosFiltrados.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Stethoscope className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Nenhum médico encontrado</p>
                </CardContent>
              </Card>
            ) : (
              medicosFiltrados.map((medico) => (
                <Card key={medico.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-3">
                          <CardTitle className="text-xl">{medico.nome}</CardTitle>
                          <Badge variant="secondary">{medico.especialidade}</Badge>
                        </div>
                        <CardDescription>{medico.crm}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="icon" onClick={() => handleEditar(medico)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => handleExcluir(medico.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Telefone:</span>
                        <p className="font-medium">{medico.telefone}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">E-mail:</span>
                        <p className="font-medium">{medico.email}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-muted-foreground">Disponibilidade:</span>
                        <p className="font-medium">{medico.disponibilidade}</p>
                      </div>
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
