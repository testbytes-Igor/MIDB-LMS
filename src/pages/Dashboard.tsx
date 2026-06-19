import Layout from "../components/Layout";

export default function Dashboard() {
  return (
    <Layout>

      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-4">

        <div className="bg-slate-900 rounded-xl p-6">
          Equipamentos
        </div>

        <div className="bg-green-900 rounded-xl p-6">
          Vigentes
        </div>

        <div className="bg-yellow-700 rounded-xl p-6">
          A vencer
        </div>

        <div className="bg-red-900 rounded-xl p-6">
          Vencidos
        </div>

      </div>

    </Layout>
  );
}