"use client"

import Link from "next/link"
import { useRef, useState, type ComponentProps } from "react"
import { FlaskRoundIcon as Flask, Menu, X } from "lucide-react"
import { LanguageSwitch } from "./LanguageSwitch"
import { useLanguage } from "@/app/contexts/LanguageContext"
import { translate } from "@/app/utils/translate"

export function Navigation() {
  const { language } = useLanguage()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <nav
      className="bg-white border-b border-gray-200"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center px-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center h-16 mr-auto lg:mr-6" onClick={() => setOpen(false)}>
          <Flask className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
          <span className="ml-1 sm:ml-2 text-base sm:text-2xl font-bold text-blue-600">SynbioCloudLab</span>
        </Link>
        <button
          type="button"
          ref={toggle}
          className="lg:hidden p-2.5 text-gray-700 rounded-md hover:bg-gray-100"
          aria-label={translate('menu', language)}
          aria-expanded={open}
          aria-controls="site-links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <div
          id="site-links"
          className={`${open ? "flex" : "hidden"} order-last w-full flex-col pb-2 lg:order-none lg:w-auto lg:flex lg:flex-row lg:h-16 lg:pb-0 lg:space-x-5 xl:space-x-8 lg:mr-auto`}
          onClick={() => setOpen(false)}
        >
          <NavLink href="/">{translate('home', language)}</NavLink>
          <NavLink href="/experiments">{translate('course', language)}</NavLink>
          <NavLink href="/virtual-lab">{translate('virtualLab', language)}</NavLink>
          <NavLink href="/experiment/real-lab-control">{translate('realLab', language)}</NavLink>
          <NavLink href="/resources">{translate('resources', language)}</NavLink>
          <NavLink
            href="https://labs.google.com/code/dsa?view=playground"
            target="_blank"
            rel="noopener noreferrer"
          >
            {translate('dataAnalyze', language)}
          </NavLink>
          <NavLink href="/help">{translate('help', language)}</NavLink>
        </div>
        <LanguageSwitch />
      </div>
    </nav>
  )
}

function NavLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center min-h-11 px-1 pt-1 border-b-2 text-sm font-medium"
      {...props}
    />
  )
}

