async function submitStudentForm(form) {
  const formData = new FormData(form);
  const payload = {
    parentId: String(formData.get("parentId") || "").trim(),
    name: String(formData.get("name") || "").trim(),
    segment: String(formData.get("segment") || "").trim(),
    series: String(formData.get("series") || "").trim(),
    className: String(formData.get("className") || "").trim(),
    teacher: String(formData.get("teacher") || "").trim(),
    attendance: Number(formData.get("attendance")),
    notes: String(formData.get("notes") || "").trim(),
  };

  try {
    await apiRequest("/api/admin/students", { method: "POST", body: payload });
    form.reset();
    await refreshBootstrap();
    window.renderAdmin();
    setAppFeedback("Estudante adicionado com sucesso.", "success");
  } catch (error) {
    setAppFeedback(error.message, "error");
  }
}

function renderStudents() {
  const pane = window.panes.students;
  const students = window.state.students;
  const escapeHtml = window.escapeHtml || ((value) => String(value || ""));

  if (!students.length) {
    pane.innerHTML = `
      <h3>Dados escolares dos alunos</h3>
      <p>Nenhum aluno cadastrado associado a sua conta.</p>
    `;
    return;
  }

  pane.innerHTML = `
    <h3>Dados escolares dos alunos</h3>
    <div class="cards-grid">
      ${students
      .map(
        (student) => {
          const safeSegment = student.segment === "infantil" ? "infantil" : "fundamental";
          const attendanceRaw = Number(student.attendance);
          const safeAttendance = Number.isFinite(attendanceRaw)
            ? Math.max(0, Math.min(100, Math.round(attendanceRaw)))
            : 0;
          const evaluations = Array.isArray(student.evaluations)
            ? student.evaluations.map((item) => `<li>${escapeHtml(item)}</li>`).join("")
            : "";

          return `
            <article class="card">
              <div class="student-header">
                <h4>${escapeHtml(student.name)}</h4>
                <span class="badge ${safeSegment}">${safeSegment === "infantil" ? "Infantil" : "Fundamental I"}</span>
              </div>
              <p><strong>Serie:</strong> ${escapeHtml(student.series)} | <strong>Turma:</strong> ${escapeHtml(student.className)}</p>
              <p><strong>Docente:</strong> ${escapeHtml(student.teacher)}</p>
              <p><strong>Frequência:</strong> ${safeAttendance}%</p>
              <div class="progress"><span style="width: ${safeAttendance}%;"></span></div>
              <p style="margin-top: 10px;"><strong>Avaliações:</strong></p>
              <ul class="list">
                ${evaluations}
              </ul>
              <p><strong>Observação:</strong> ${escapeHtml(student.notes)}</p>
              ${window.currentUser && window.currentUser.role === "admin" ? `<button class="small-btn ghost-btn" style="margin-top: 12px; width: 100%;" data-action="edit-student" data-id="${escapeHtml(student.id)}">Editar Aluno</button>` : ''}
            </article>
          `;
        },
      )
      .join("")}
    </div>
  `;
}

window.submitStudentForm = submitStudentForm;
window.renderStudents = renderStudents;
