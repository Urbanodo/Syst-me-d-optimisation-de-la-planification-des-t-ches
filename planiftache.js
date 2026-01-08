// ================================
// Planificateur de Tâches Léger
// ================================

// Classe représentant une tâche
class Task {
  constructor(name, startTime, endTime, priority) {
    this.name = name;           // Nom de la tâche
    this.startTime = startTime; // Heure de début
    this.endTime = endTime;     // Heure de fin
    this.priority = priority;   // "élevée", "moyenne", "faible"
  }
}

// Liste de tâches
const tasks = [
  new Task("Tâche 1", 9, 11, "élevée"),
  new Task("Tâche 2", 10, 12, "moyenne"),
  new Task("Tâche 3", 13, 15, "faible"),
  new Task("Tâche 4", 14, 16, "élevée"),
  new Task("Tâche 5", 11, 13, "moyenne")
];

// ================================
// 1. Trier les tâches par heure de début
// ================================
function sortTasksByStartTime(taskList) {
  return taskList.sort((a, b) => a.startTime - b.startTime);
}

// ================================
// 2. Regrouper les tâches par priorité
// ================================
function groupTasksByPriority(taskList) {
  const groups = {
    élevée: [],
    moyenne: [],
    faible: []
  };

  for (let task of taskList) {
    groups[task.priority].push(task);
  }
  return groups;
}

// ================================
// 3. Détecter les tâches qui se chevauchent
// ================================
function findOverlappingTasks(taskList) {
  const overlaps = [];
  const sortedTasks = sortTasksByStartTime([...taskList]);

  for (let i = 0; i < sortedTasks.length - 1; i++) {
    const current = sortedTasks[i];
    const next = sortedTasks[i + 1];
    if (current.endTime > next.startTime) {
      overlaps.push([current, next]);
    }
  }
  return overlaps;
}

// ================================
// 4. Estimation mémoire
// ================================
function estimateMemoryUsage(taskList) {
  const sizePerTask = 4 * 8; // approx 4 champs × 8 octets
  return taskList.length * sizePerTask;
}

// ================================
// 5. Affichage des résultats dynamiques
// ================================
console.log("===== Tâches triées par heure de début =====");
console.table(sortTasksByStartTime([...tasks]));

console.log("===== Tâches regroupées par priorité =====");
console.log(groupTasksByPriority(tasks));

console.log("===== Tâches qui se chevauchent =====");
const overlaps = findOverlappingTasks(tasks);
overlaps.forEach(pair => {
  console.log(`${pair[0].name} chevauche ${pair[1].name}`);
});

console.log("===== Estimation mémoire utilisée =====");
console.log(estimateMemoryUsage(tasks), "octets");
