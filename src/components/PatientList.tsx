import { usePatientStore } from "../stores/patientStore";
import PatientDetails from "./PatientDetails";

export default function PatientList() {
  const patients = usePatientStore((state) => state.patients);

  return (
    <div className="w-full my-15 md:my-0 md:w-1/2 lg:3/5 h-screen overflow-y-scroll">
      {patients.length ? (
        <>
          <h2 className="font-black text-3xl text-center">
            Listado de Pacientes
          </h2>
          <p className="text-xl mt-5 mb-10 text-center">
            Administra tus {""}
            <span className="text-indigo-600 font-bold">Pacientes y Citas</span>
          </p>
          {patients.map((p) => (
            <PatientDetails key={p.id} patient={p} />
          ))}
        </>
      ) : (
        <>
          <h2 className="font-black text-3xl text-center">No hay pacientes</h2>
          <p className="text-xl mt-5 mb-10 text-center">
            Comienza agregando pacientes {""}
            <span className="text-indigo-600 font-bold">
              y apareceran en este lugar
            </span>
          </p>
        </>
      )}
    </div>
  );
}
