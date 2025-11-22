import { useForm } from "react-hook-form";
import Error from "./Error";
import type { DraftPatient, Patient } from "../types";
import { usePatientStore } from "../stores/patientStore";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function PatientForm() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<DraftPatient>();

  // formas de usar una store en zustand
  // 1.  const {addPatient} = usePatientStore()
  // 2.  const addPatient = usePatientStore((state) => state.addPatient);

  const patients = usePatientStore((state) => state.patients);
  const addPatient = usePatientStore((state) => state.addPatient);
  const updatePatient = usePatientStore((state) => state.updatePatient);
  const activeId = usePatientStore((state) => state.activeId);

  useEffect(() => {
    if (activeId) {
      const activePatient = patients.find((p) => p.id === activeId)!;
      // En el curso colocan el setValue manual, pero investigando en GPT
      // Descubri que para "rellenar" formularios es mejor el reset y el obj completo
      // Ya en casos mas especificos de algun campo X conviene el setValue
      // Ej : setValue("caretaker", activePatient.caretaker)
      // Me acabo de dar cuenta pq xd, el reset almacena el ultimo como default,
      // Al hacer reset aqui, el reset() de registerPatient restablecera al ultimo default,
      // Osea este y no lo limpiara a valores por defectos.

      // as (keyof DraftPatient) => devuelve la union de todas las claves.
      // Ej: "name" | "caretaker" | "email" ....
      // Y con [] se accede a cada con cada key al type DraftPatient
      // Quedando algo como DraftPatient["name"], DraftPatient["id"] por cada iteracion...
      // Lo otro es basico y es usar el setValue(key, activePatient[key])
      // siendo activePatient[key] el que devolvera el valor de dicha clave al puro estilo de objetos
      (Object.keys(activePatient) as (keyof DraftPatient)[]).forEach((key) => {
        setValue(key, activePatient[key]);
      });
    }
  }, [activeId, patients, reset, setValue]);

  const registerPatient = (data: DraftPatient) => {
    if (activeId) {
      updatePatient({ id: activeId, ...data } as Patient);
      toast.success("Paciente actualizado correctamente");
    } else {
      addPatient(data);
      toast.success("Paciente registrado correctamente");
    }
    reset();
  };

  return (
    <div className="md:w-1/2 lg:w-2/5 mx-5">
      <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

      <p className="text-lg mt-5 text-center mb-10">
        Añade Pacientes y {""}
        <span className="text-indigo-600 font-bold">Administralos</span>
      </p>

      <form
        className="bg-white shadow-md rounded-lg py-10 px-5 mb-10"
        noValidate
        onSubmit={handleSubmit(registerPatient)}
      >
        <div className="mb-5">
          <label htmlFor="name" className="text-sm uppercase font-bold">
            Paciente
          </label>
          <input
            id="name"
            className="w-full p-3  border border-gray-100"
            type="text"
            placeholder="Nombre del Paciente"
            {...register("name", {
              // al nombrarlo "name" para el campo required se recupera accediendo a .name
              required: "El nombre del paciente es obligatorio",
            })}
          />

          {errors.name && <Error>{errors.name?.message}</Error>}
        </div>

        <div className="mb-5">
          <label htmlFor="caretaker" className="text-sm uppercase font-bold">
            Propietario
          </label>
          <input
            id="caretaker"
            className="w-full p-3  border border-gray-100"
            type="text"
            placeholder="Nombre del Propietario"
            {...register("caretaker", {
              required: "El nombre del propietario es obligatorio",
            })}
          />

          {errors.caretaker && <Error>{errors.caretaker?.message}</Error>}
        </div>

        <div className="mb-5">
          <label htmlFor="email" className="text-sm uppercase font-bold">
            Email
          </label>
          <input
            id="email"
            className="w-full p-3  border border-gray-100"
            type="email"
            placeholder="Email de Registro"
            {...register("email", {
              required: "El Email es Obligatorio",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Email no valido",
              },
            })}
          />

          {errors.email && <Error>{errors.email?.message}</Error>}
        </div>

        <div className="mb-5">
          <label htmlFor="date" className="text-sm uppercase font-bold">
            Fecha Alta
          </label>
          <input
            id="date"
            className="w-full p-3  border border-gray-100"
            type="date"
            {...register("date", {
              required: "La fecha de alta es obligatoria",
            })}
          />

          {errors.date && <Error>{errors.date?.message}</Error>}
        </div>

        <div className="mb-5">
          <label htmlFor="symptoms" className="text-sm uppercase font-bold">
            Síntomas
          </label>
          <textarea
            id="symptoms"
            className="w-full p-3  border border-gray-100"
            placeholder="Síntomas del paciente"
            {...register("symptoms", {
              required: "Los sintomas son obligatorios",
            })}
            onInput={(e) => {
              // Para autoajustar el text area hasta un maximo de 180px
              const target = e.target as HTMLTextAreaElement;
              target.style.height = "auto";
              target.style.height = `${Math.min(target.scrollHeight, 120)}px`;
            }}
          />

          {errors.symptoms && <Error>{errors.symptoms?.message}</Error>}
        </div>

        <input
          type="submit"
          className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
          value="Guardar Paciente"
        />
      </form>
    </div>
  );
}
