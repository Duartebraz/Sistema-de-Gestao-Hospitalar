"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Search, Pencil, Trash2, User } from "lucide-react"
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
import { useToast } from "@/hooks/use-toast"

type Paciente = {
  id: number
  nome: string
  cpf: string
  dataNascimento: string
  telefone: string
  email: string
  cep?: string
  rua?: string
  numero?: string
  bairro?: string
  cidade?: string
  endereco?: string
}

const pacientesIniciais: Paciente[] = [
  {
    id: 1,
    nome: "Maria Silva Santos",
    cpf: "123.456.789-00",
    dataNascimento: "1985-03-15",
    telefone: "(81) 98765-4321",
    email: "maria.silva@email.com",
    cep: "50900-150",
    rua: "Rua Serra Branca",
    numero: "123",
    bairro: "Barro",
    cidade: "Recife - PE",
  },
  {
    id: 2,
    nome: "João Pedro Oliveira",
    cpf: "987.654.321-00",
    dataNascimento: "1990-07-22",
    telefone: "(81) 91234-5678",
    email: "joao.oliveira@email.com",
    cep: "50030-917",
    rua: "Avenida Barbosa Lima",
    numero: "149",
    bairro: "Recife",
    cidade: "Recife - PE",
  },
]

export default function PacientesPage() {
  const [pacientes, setPacientes] = useState<Paciente[]>(() => {
    if (typeof window !== 'undefined') {
      const dataVersion = localStorage.getItem('dataVersion')
      if (dataVersion !== '2.0') {
        localStorage.clear()
        localStorage.setItem('dataVersion', '2.0')
        localStorage.setItem('pacientes', JSON.stringify(pacientesIniciais))
        return pacientesIniciais
      }
      const savedPacientes = localStorage.getItem('pacientes')
      if (savedPacientes) {
        return JSON.parse(savedPacientes)
      } else {
        localStorage.setItem('pacientes', JSON.stringify(pacientesIniciais))
        return pacientesIniciais
      }
    }
    return pacientesIniciais
  })

  useEffect(() => {
    localStorage.setItem('pacientes', JSON.stringify(pacientes))
  }, [pacientes])
  const [busca, setBusca] = useState("")
  const [dialogAberto, setDialogAberto] = useState(false)
  const [pacienteEditando, setPacienteEditando] = useState<Paciente | null>(null)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    dataNascimento: "",
    telefone: "",
    email: "",
    cep: "",
    rua: "",
    numero: "",
    bairro: "",
    cidade: "",
  })

  const pacientesFiltrados = pacientes.filter(
    (p) => p.nome.toLowerCase().includes(busca.toLowerCase()) || p.cpf.includes(busca),
  )

  const resetForm = () => {
    setFormData({
      nome: "",
      cpf: "",
      dataNascimento: "",
      telefone: "",
      email: "",
      cep: "",
      rua: "",
      numero: "",
      bairro: "",
      cidade: "",
    })
    setPacienteEditando(null)
  }

  const buscarCep = async (cep: string) => {
    if (cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
        const data = await response.json()
        if (!data.erro) {
          setFormData(prev => ({
            ...prev,
            rua: data.logradouro,
            bairro: data.bairro,
            cidade: `${data.localidade} - ${data.uf}`
          }))
        }
      } catch (error) {
        console.error('Erro ao buscar CEP:', error)
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (pacienteEditando) {
      setPacientes(pacientes.map((p) => (p.id === pacienteEditando.id ? { ...formData, id: p.id } : p)))
      toast({
        title: "Paciente atualizado",
        description: "Os dados do paciente foram atualizados com sucesso.",
      })
    } else {
      const novoPaciente: Paciente = {
        ...formData,
        id: Math.max(...pacientes.map((p) => p.id), 0) + 1,
      }
      setPacientes([...pacientes, novoPaciente])
      toast({
        title: "Paciente cadastrado",
        description: "Novo paciente adicionado ao sistema.",
      })
    }

    setDialogAberto(false)
    resetForm()
  }

  const handleEditar = (paciente: Paciente) => {
    setPacienteEditando(paciente)
    setFormData({
      nome: paciente.nome,
      cpf: paciente.cpf,
      dataNascimento: paciente.dataNascimento,
      telefone: paciente.telefone,
      email: paciente.email,
      cep: paciente.cep || "",
      rua: paciente.rua || "",
      numero: paciente.numero || "",
      bairro: paciente.bairro || "",
      cidade: paciente.cidade || "",
    })
    setDialogAberto(true)
  }

  const handleExcluir = (id: number) => {
    setPacientes(pacientes.filter((p) => p.id !== id))
    toast({
      title: "Paciente removido",
      description: "O paciente foi removido do sistema.",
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
              <h1 className="text-2xl font-bold text-foreground">Gestão de Pacientes</h1>
              <p className="text-sm text-muted-foreground">Cadastro e gerenciamento de pacientes</p>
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
                placeholder="Buscar por nome ou CPF..."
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
                  Novo Paciente
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{pacienteEditando ? "Editar Paciente" : "Novo Paciente"}</DialogTitle>
                  <DialogDescription>
                    {pacienteEditando ? "Atualize os dados do paciente" : "Preencha os dados do novo paciente"}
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
                        <Label htmlFor="cpf">CPF</Label>
                        <Input
                          id="cpf"
                          value={formData.cpf}
                          onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, '')
                            if (value.length > 11) return
                            if (value.length === 11) {
                              value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
                            } else if (value.length >= 7) {
                              value = value.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3')
                            } else if (value.length >= 4) {
                              value = value.replace(/(\d{3})(\d{1,3})/, '$1.$2')
                            }
                            setFormData({ ...formData, cpf: value })
                          }}
                          placeholder="000.000.000-00"
                          maxLength={14}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="dataNascimento">Data de Nascimento</Label>
                        <Input
                          id="dataNascimento"
                          type="date"
                          value={formData.dataNascimento}
                          onChange={(e) => setFormData({ ...formData, dataNascimento: e.target.value })}
                          required
                        />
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
                      <Label htmlFor="cep">CEP</Label>
                      <Input
                        id="cep"
                        value={formData.cep}
                        onChange={(e) => {
                          let value = e.target.value.replace(/\D/g, '')
                          if (value.length > 8) return
                          if (value.length === 8) {
                            value = value.replace(/(\d{5})(\d{3})/, '$1-$2')
                            buscarCep(value.replace('-', ''))
                          } else if (value.length >= 6) {
                            value = value.replace(/(\d{5})(\d{0,3})/, '$1-$2')
                          }
                          setFormData({ ...formData, cep: value })
                        }}
                        placeholder="00000-000"
                        maxLength={9}
                        required
                      />
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="grid gap-2 sm:col-span-2">
                        <Label htmlFor="rua">Rua</Label>
                        <Input
                          id="rua"
                          value={formData.rua}
                          onChange={(e) => setFormData({ ...formData, rua: e.target.value })}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="numero">Número</Label>
                        <Input
                          id="numero"
                          value={formData.numero}
                          onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="bairro">Bairro</Label>
                        <Input
                          id="bairro"
                          value={formData.bairro}
                          onChange={(e) => setFormData({ ...formData, bairro: e.target.value })}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="cidade">Cidade</Label>
                        <Input
                          id="cidade"
                          value={formData.cidade}
                          onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setDialogAberto(false)}>
                      Cancelar
                    </Button>
                    <Button type="submit">{pacienteEditando ? "Atualizar" : "Cadastrar"}</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {pacientesFiltrados.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Nenhum paciente encontrado</p>
                </CardContent>
              </Card>
            ) : (
              pacientesFiltrados.map((paciente) => (
                <Card key={paciente.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 flex-1">
                        <CardTitle className="text-xl">{paciente.nome}</CardTitle>
                        <CardDescription>CPF: {paciente.cpf}</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="icon" onClick={() => handleEditar(paciente)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => handleExcluir(paciente.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Data de Nascimento:</span>
                        <p className="font-medium">{new Date(paciente.dataNascimento).toLocaleDateString("pt-BR")}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Telefone:</span>
                        <p className="font-medium">{paciente.telefone}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">E-mail:</span>
                        <p className="font-medium">{paciente.email}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-muted-foreground">Endereço:</span>
                        <p className="font-medium">{paciente.rua}, {paciente.numero} - {paciente.bairro}, {paciente.cidade}</p>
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
