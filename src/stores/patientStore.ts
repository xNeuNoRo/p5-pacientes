import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { DraftPatient, Patient } from "../types";

type PatientState = {
  patients: Patient[];
  activeId: Patient["id"];
  addPatient: (data: DraftPatient) => void;
  deletePatient: (id: Patient["id"]) => void;
  getPatientById: (id: Patient["id"]) => void;
  updatePatient: (data: Patient) => void;
};

const createPatient = (patient: DraftPatient): Patient => {
  return {
    id: crypto.randomUUID(),
    ...patient,
  };
};

const updatePatient = (patients: Patient[], data: Patient) => {
  const patientIndex = patients.findIndex((p) => p.id === data.id);

  const updatedPatients = [...patients];
  updatedPatients[patientIndex] = data;
  return updatedPatients;
};

export const usePatientStore = create<PatientState>()(
  devtools(
    persist(
      (set, get) => ({
        patients: [],
        activeId: "",
        addPatient: (data) => {
          set((state) => ({
            patients: [...state.patients, createPatient(data)],
          }));
        },
        deletePatient: (id) => {
          set((state) => ({
            patients: state.patients.filter((p) => p.id !== id),
          }));
        },
        getPatientById: (id) => {
          set(() => ({
            activeId: id,
          }));
        },
        updatePatient: (data) => {
          // get() => devuelve todo lo del state de la store, y de ahi accedo a patients
          set(() => ({
            patients: updatePatient(get().patients, data),
            activeId: "",
          }));
        },
      }),
      {
        name: "patientStorage",
        // Para cambiar el tipo de almacenamiento segun convenga
        // sessionStorage => solo durante la sesion actual activa
        //storage: createJSONStorage(() => sessionStorage o localStorage),
      }
    )
  )
);
