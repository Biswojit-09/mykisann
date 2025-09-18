"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useTheme } from "@/components/theme-provider"
import { Palette, X, Moon, Sun, Monitor } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function ThemeCustomizer() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme()

  const colorThemes = [
    { name: "green", label: "Green", color: "bg-green-500" },
    { name: "blue", label: "Blue", color: "bg-blue-500" },
    { name: "purple", label: "Purple", color: "bg-purple-500" },
    { name: "orange", label: "Orange", color: "bg-orange-500" },
  ]

  const themeOptions = [
    { name: "light", label: "Light", icon: Sun },
    { name: "dark", label: "Dark", icon: Moon },
    { name: "system", label: "System", icon: Monitor },
  ]

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 h-12 w-12 rounded-full shadow-lg"
        size="icon"
      >
        <Palette className="h-5 w-5" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-80 bg-background border-l shadow-xl z-50 overflow-y-auto"
            >
              <Card className="h-full rounded-none border-0">
                <CardHeader className="border-b">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <Palette className="h-5 w-5 mr-2" />
                      Customize Theme
                    </CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="text-sm font-medium mb-3">Appearance</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {themeOptions.map((option) => {
                        const Icon = option.icon
                        return (
                          <Button
                            key={option.name}
                            variant={theme === option.name ? "default" : "outline"}
                            size="sm"
                            onClick={() => setTheme(option.name as any)}
                            className="flex flex-col h-16 gap-1"
                          >
                            <Icon className="h-4 w-4" />
                            <span className="text-xs">{option.label}</span>
                          </Button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-3">Primary Color</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {colorThemes.map((color) => (
                        <Button
                          key={color.name}
                          variant={colorTheme === color.name ? "default" : "outline"}
                          onClick={() => setColorTheme(color.name as any)}
                          className="flex items-center justify-start h-12 gap-3"
                        >
                          <div className={`w-4 h-4 rounded-full ${color.color}`} />
                          {color.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-3">Preview</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Badge className="mb-2">Primary Color</Badge>
                        <p className="text-sm text-muted-foreground">
                          This is how your primary color looks in the interface.
                        </p>
                      </div>
                      <Button className="w-full">Sample Button</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
