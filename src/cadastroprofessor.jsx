export default function CadastroProfessor() {
  return (
    <div className="p-4 bg-white rounded shadow-sm border-top border-info border-5">
      <h2 className="text-info mb-4">Cadastro de Professor</h2>

      <form className="row g-3">
        <div className="col-12">
          <input
            type="text"
            className="form-control"
            placeholder="Nome do Professor"
          />
        </div>

        <div className="col-12">
          <input
            type="text"
            className="form-control"
            placeholder="Disciplina"
          />
        </div>

        <div className="col-12 text-end">
          <button type="submit" className="btn btn-info text-white px-5">
            Gravar Dados
          </button>
        </div>
      </form>
    </div>
  );
}