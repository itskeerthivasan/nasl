import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import config from '@payload-config'
import React from 'react'
import type { ServerFunctionClient } from 'payload'
import '@payloadcms/ui/scss/app.scss'
import { importMap } from './admin/importMap.js'
import '@payloadcms/ui/styles.css'

type Args = {
  children: React.ReactNode
}

export default async function Layout({ children }: Args) {
  const serverFn: ServerFunctionClient = async function (args) {
    'use server'
    return handleServerFunctions({
      ...args,
      config,
      importMap,
    })
  }

  return (
    <RootLayout config={config} importMap={{}} serverFunction={serverFn}>
      {children}
    </RootLayout>
  )
}
