import { db } from "./server/db.js";
import { teachers, courses } from "./shared/schema.js";

async function addSampleData() {
  try {
    // Add sample teachers
    const newTeachers = await db.insert(teachers).values([
      {
        name: "李老師",
        subject: "數學",
        email: "li@school.edu",
        grade: "高一",
        preferences: { maxPeriodsPerDay: 4, preferredDays: ["Monday", "Wednesday", "Friday"] }
      },
      {
        name: "王老師",
        subject: "英文",
        email: "wang@school.edu",
        grade: "高二",
        preferences: { maxPeriodsPerDay: 5, preferredDays: ["Tuesday", "Thursday"] }
      },
      {
        name: "陳老師",
        subject: "物理",
        email: "chen@school.edu",
        grade: "高一",
        preferences: { maxPeriodsPerDay: 4, preferredDays: ["Monday", "Wednesday"] }
      },
      {
        name: "張老師",
        subject: "化學",
        email: "zhang@school.edu",
        grade: "高二",
        preferences: { maxPeriodsPerDay: 5, preferredDays: ["Tuesday", "Thursday", "Friday"] }
      },
      {
        name: "劉老師",
        subject: "歷史",
        email: "liu@school.edu",
        grade: "高一",
        preferences: { maxPeriodsPerDay: 4, preferredDays: ["Monday", "Tuesday", "Friday"] }
      }
    ]).returning();

    // Add sample courses  
    const newCourses = await db.insert(courses).values([
      { name: "高一數學", subject: "數學", grade: "高一", classNumber: "甲", periodsPerWeek: 4, teacherId: newTeachers[0].id },
      { name: "高二英文", subject: "英文", grade: "高二", classNumber: "乙", periodsPerWeek: 3, teacherId: newTeachers[1].id },
      { name: "高一物理", subject: "物理", grade: "高一", classNumber: "甲", periodsPerWeek: 3, teacherId: newTeachers[2].id },
      { name: "高二化學", subject: "化學", grade: "高二", classNumber: "乙", periodsPerWeek: 3, teacherId: newTeachers[3].id },
      { name: "高一歷史", subject: "歷史", grade: "高一", classNumber: "甲", periodsPerWeek: 2, teacherId: newTeachers[4].id },
      { name: "高二數學", subject: "數學", grade: "高二", classNumber: "乙", periodsPerWeek: 4, teacherId: newTeachers[0].id },
      { name: "高一英文", subject: "英文", grade: "高一", classNumber: "甲", periodsPerWeek: 3, teacherId: newTeachers[1].id },
      { name: "高一化學", subject: "化學", grade: "高一", classNumber: "甲", periodsPerWeek: 3, teacherId: newTeachers[3].id }
    ]).returning();

    console.log("✅ 已添加 5 位教師和 8 門課程");
    console.log("教師:", newTeachers.map(t => t.name).join(", "));
    console.log("課程:", newCourses.map(c => c.name).join(", "));
    process.exit(0);
  } catch (error) {
    console.error("❌ 添加數據失敗:", error);
    process.exit(1);
  }
}

addSampleData();
