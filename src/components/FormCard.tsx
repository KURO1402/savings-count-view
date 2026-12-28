import { useState } from 'react'

type Campo = {
  nombre: string 
  etiqueta: string
  type: string
  placeholder: string
}

type FormCardProps = {
  campos: Campo[]
  textoBoton: string
  mensaje: string
  cargando: boolean
  onSubmit: (valores: Record<string, string>) => void
}

const FormCard = ({ campos, textoBoton, mensaje, cargando, onSubmit }: FormCardProps) => {
  const [valores, setValores] = useState<Record<string, string>>({})

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit(valores)
      }}
      className="w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50"
    >
      {campos.map((campo) => (
        <div key={campo.nombre}>
          <label htmlFor={campo.nombre} className="mb-1.5 block text-sm font-medium text-slate-700">
            {campo.etiqueta}
          </label>
          <input
            id={campo.nombre}
            type={campo.type}
            placeholder={campo.placeholder}
            value={valores[campo.nombre] ?? ''}
            onChange={(e) => setValores({ ...valores, [campo.nombre]: e.target.value })}
            required
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>
      ))}

      <div role="alert" className="min-h-5 text-sm text-red-500">{mensaje}</div>

      <button
        type="submit"
        disabled={cargando}
        className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98] disabled:opacity-50"
      >
        {cargando ? 'Enviando...' : textoBoton}
      </button>
    </form>
  )
}

export default FormCard