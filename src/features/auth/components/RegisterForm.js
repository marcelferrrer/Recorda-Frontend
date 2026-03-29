'use client'

import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Box, Card, Flex, Text, Heading,
  TextField, Select, Button, Callout,
  Separator, Theme,
} from '@radix-ui/themes'
import '@radix-ui/themes/styles.css'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7201'

const schema = z.object({
  businessName: z.string().min(2, 'Ingresa el nombre del negocio'),
  businessType: z.string().min(1, 'Selecciona el tipo de negocio'),
  slug: z
    .string()
    .min(3, 'Mínimo 3 caracteres')
    .regex(/^[a-z0-9-]+$/, 'Solo minúsculas, números y guiones'),
  fullName: z.string().min(2, 'Ingresa tu nombre completo'),
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'Mínimo 8 caracteres'),
})

function RegisterForm() {
  const navigate=useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      businessName: '',
      businessType: '',
      slug: '',
      fullName: '',
      email: '',
      password: '',
    },
  })

  // Auto-genera slug desde el nombre del negocio
  const businessName = watch('businessName')
  useEffect(() => {
    if (!businessName) return
    const slug = businessName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
    setValue('slug', slug, { shouldValidate: true })
  }, [businessName, setValue])

  const onSubmit = async (data) => {
    try {
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const json = await res.json()

      if (!res.ok) {
        if (json.message?.toLowerCase().includes('identificador')) {
          setError('slug', { message: 'Este identificador ya está en uso' })
        } else {
          setError('root', { message: json.message || 'Error al registrar' })
        }
        return
      }

      localStorage.setItem('token', json.token)
      localStorage.setItem('user', JSON.stringify(json.user))
      navigate('/')
    } catch {
      setError('root', { message: 'No se pudo conectar con el servidor' })
    }
  }

  return (
      <Box
        style={{
          minHeight: '100vh',
          background: 'var(--gray-2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
        }}
      >
        <Box style={{ width: '100%', maxWidth: '480px' }}>

          <Flex direction="column" align="center" mb="6">
 
            <Heading size="5" weight="bold">Registrar</Heading>
            <Text size="2" color="gray" mt="1">Empieza a gestionar tus citas hoy</Text>
          </Flex>

          <Card size="3">
            <form onSubmit={handleSubmit(onSubmit)}>
              <Flex direction="column" gap="4">

                {errors.root && (
                  <Callout.Root color="red" size="1">
                    <Callout.Text>{errors.root.message}</Callout.Text>
                  </Callout.Root>
                )}

                {/* Nombre del negocio */}
                <Flex direction="column" gap="1">
                  <Text size="2" weight="medium" color="gray">Nombre del negocio</Text>
                  <TextField.Root
                    placeholder="Barbería El Maestro"
                    color={errors.businessName ? 'red' : 'violet'}
                    size="2"
                    {...register('businessName')}
                  />
                  {errors.businessName && (
                    <Text size="1" color="red">{errors.businessName.message}</Text>
                  )}
                </Flex>

                {/* Tipo + Slug */}
                <Flex gap="3">
                  <Flex direction="column" gap="1" style={{ flex: 1 }}>
                    <Text size="2" weight="medium" color="gray">Tipo de negocio</Text>
                    <Select.Root
                      onValueChange={v => setValue('businessType', v, { shouldValidate: true })}
                    >
                      <Select.Trigger
                        placeholder="Seleccionar..."
                        color={errors.businessType ? 'red' : 'violet'}
                        style={{ width: '100%' }}
                      />
                      <Select.Content>
                        <Select.Item value="barberia">Barbería</Select.Item>
                        <Select.Item value="dental">Dentista</Select.Item>
                        <Select.Item value="estetica">Estética</Select.Item>
                        <Select.Item value="psicologo">Psicólogo</Select.Item>
                        <Select.Item value="spa">Spa</Select.Item>
                        <Select.Item value="otro">Otro</Select.Item>
                      </Select.Content>
                    </Select.Root>
                    {errors.businessType && (
                      <Text size="1" color="red">{errors.businessType.message}</Text>
                    )}
                  </Flex>

                  <Flex direction="column" gap="1" style={{ flex: 1 }}>
                    <Text size="2" weight="medium" color="gray">Identificador URL</Text>
                    <TextField.Root
                      placeholder="mi-negocio"
                      color={errors.slug ? 'red' : 'violet'}
                      size="2"
                      style={{ fontFamily: 'monospace' }}
                      {...register('slug')}
                    />
                    {errors.slug && (
                      <Text size="1" color="red">{errors.slug.message}</Text>
                    )}
                  </Flex>
                </Flex>

                <Separator size="4" />
                <Text size="1" color="gray">Tu cuenta personal</Text>

                {/* Nombre completo */}
                <Flex direction="column" gap="1">
                  <Text size="2" weight="medium" color="gray">Tu nombre completo</Text>
                  <TextField.Root
                    placeholder="Carlos Maestro"
                    color={errors.fullName ? 'red' : 'violet'}
                    size="2"
                    {...register('fullName')}
                  />
                  {errors.fullName && (
                    <Text size="1" color="red">{errors.fullName.message}</Text>
                  )}
                </Flex>

                {/* Email + Password */}
                <Flex gap="3">
                  <Flex direction="column" gap="1" style={{ flex: 1 }}>
                    <Text size="2" weight="medium" color="gray">Email</Text>
                    <TextField.Root
                      type="email"
                      placeholder="tu@email.com"
                      color={errors.email ? 'red' : 'violet'}
                      size="2"
                      {...register('email')}
                    />
                    {errors.email && (
                      <Text size="1" color="red">{errors.email.message}</Text>
                    )}
                  </Flex>

                  <Flex direction="column" gap="1" style={{ flex: 1 }}>
                    <Text size="2" weight="medium" color="gray">Contraseña</Text>
                    <TextField.Root
                      type="password"
                      placeholder="Mínimo 8 caracteres"
                      color={errors.password ? 'red' : 'violet'}
                      size="2"
                      {...register('password')}
                    />
                    {errors.password && (
                      <Text size="1" color="red">{errors.password.message}</Text>
                    )}
                  </Flex>
                </Flex>

                <Flex justify="between" align="center" mt="2">
                  <Button
                    type="button"
                    variant="surface"
                    style={{width:"40%"}}
                    onClick={() => navigate('/')}
                  >
                    Ya tengo cuenta
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    style={{width:"40%"}}
                  >
                    {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
                  </Button>
                </Flex>

              </Flex>
            </form>
          </Card>

          <Text size="1" color="gray" align="center" as="p" mt="4">
            Al registrarte aceptas los términos de servicio
          </Text>
        </Box>
      </Box>
  )
}
export default RegisterForm