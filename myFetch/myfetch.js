fetch("https://dattebayo-api.onrender.com/characters")
  .then((response) => response.json())
  .then((data) => {
    const allCharacters = data.characters;

    const result = allCharacters.slice(0, 5).map((item) => {
      return {
        name: item.name,
        jutsu: item.jutsu,
      };
    });

    console.log("ข้อมูลที่คัดเลือกมาแล้ว:", result);
  })
  .catch((error) => {
    console.error("เกิดข้อผิดพลาด:", error);
  });
