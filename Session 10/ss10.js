let squad = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
  { id: 3, name: "Le Van C", goals: 0, position: "DF" },
  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
  { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];

function showSquad() {
  console.log("=> DANH SÁCH:");
  squad.forEach((player) => {
    console.log(
      `Mã ${player.id} - ${player.name} (${player.position}): ${player.goals} bàn`,
    );
  });
}

function addPlayer() {
  const name = prompt("Nhập tên cầu thủ:");
  const goals = Number(prompt("Nhập số bàn thắng:"));
  const position = prompt("Nhập vị trí (FW/MF/DF/GK):");

  const newPlayer = {
    id: squad.length > 0 ? squad[squad.length - 1].id + 1 : 1,
    name,
    goals,
    position,
  };

  squad.push(newPlayer);
  console.log("=> Đã thêm cầu thủ thành công!");
}

function findPlayerById() {
  const id = Number(prompt("Nhập ID cần tìm:"));

  const player = squad.find((p) => p.id === id);

  if (player) {
    console.log("=> Tìm thấy:");
    console.log(player);
  } else {
    console.log("=> Không tìm thấy cầu thủ!");
  }
}

function updateGoals() {
  const id = Number(prompt("Nhập ID cầu thủ vừa ghi bàn:"));

  const player = squad.find((p) => p.id === id);

  if (player) {
    player.goals += 1;
    console.log(
      `=> Đã cập nhật: ${player.name} hiện có ${player.goals} bàn thắng.`,
    );
  } else {
    console.log("=> Không tìm thấy cầu thủ!");
  }
}

function deletePlayer() {
  const id = Number(prompt("Nhập ID cầu thủ cần xóa:"));

  const index = squad.findIndex((p) => p.id === id);

  if (index !== -1) {
    const removed = squad.splice(index, 1);
    console.log(`=> Đã chuyển nhượng cầu thủ ${removed[0].name}`);
  } else {
    console.log("=> Không tìm thấy cầu thủ!");
  }
}

function menu() {
  let choice;

  do {
    choice = prompt(`
--- FOOTBALL MANAGER PRO ---

1. Xem đội hình
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ (Chuyển nhượng)
0. Thoát

Bạn chọn:
        `);

    switch (choice) {
      case "1":
        showSquad();
        break;
      case "2":
        addPlayer();
        break;
      case "3":
        findPlayerById();
        break;
      case "4":
        updateGoals();
        break;
      case "5":
        deletePlayer();
        break;
      case "0":
        console.log("=> Thoát chương trình.");
        break;
      default:
        console.log("=> Lựa chọn không hợp lệ!");
    }
  } while (choice !== "0");
}

menu();
