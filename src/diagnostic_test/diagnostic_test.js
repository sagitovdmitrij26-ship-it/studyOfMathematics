import "./diagnostic_test.css";
/* импортируем написанный нами хук useDiagnosticTasks.js */
import useDiagnosticTasks from "./useDiagnosticTasks";

function Diagnostic_test() {
    /* вызываем хук useDiagnosticTasks чтобы получить массив вопросов для теста */
    const { tasks, selectedClass, selectedLevel, selectedSubject} = useDiagnosticTasks();
    /* первая задача task в массиве tasks создадим переменную */
    const task = tasks[0];
    
    return (        
        <div className="diagnostic_test">
            <h1>Диагностический тест</h1>
            <div className="your-choice">
                <span className='greenDot'></span> {/* зелёная точка */}
                <h3>{selectedClass} </h3>
                <span></span>
                <h3>{selectedLevel} уровень </h3>
                <span></span>
                <h3>{selectedSubject} </h3>
            </div>
        </div >
    )
}

export default Diagnostic_test;
