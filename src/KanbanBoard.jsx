import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import useStore from './store';
import { useState, useEffect } from 'react';

// --- DIŞ API (THIRD-PARTY API) BİLEŞENİ BAŞLANGICI ---
const MotivationWidget = () => {
  const [quote, setQuote] = useState("Loading motivation...");
  const [author, setAuthor] = useState("");

  useEffect(() => {
    // DummyJSON API'sinden rastgele bir söz çekiyoruz
    fetch('https://dummyjson.com/quotes/random')
      .then(res => res.json())
      .then(data => {
        setQuote(data.quote);
        setAuthor(data.author);
      })
      .catch(() => setQuote("Stay focused and keep coding!")); // Hata olursa yedek söz
  }, []);

  return (
    <div style={{ padding: '15px', backgroundColor: '#e6f7ff', borderRadius: '8px', marginBottom: '20px', border: '1px solid #91d5ff' }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#0050b3' }}>💡 Daily Team Motivation</h4>
      <p style={{ fontStyle: 'italic', margin: 0, color: '#333' }}>"{quote}"</p>
      <p style={{ textAlign: 'right', margin: '5px 0 0 0', fontWeight: 'bold', color: '#555' }}>- {author}</p>
    </div>
  );
};
// --- DIŞ API BİLEŞENİ BİTİŞİ ---

// 1. Yup ile Form Doğrulama Kuralları
const schema = yup.object().shape({
  title: yup.string()
    .required('Task title is required!')
    .min(3, 'Must be at least 3 characters.'),
  description: yup.string()
    .required('Description is required!')
});

const KanbanBoard = () => {
  // Zustand store'dan fonksiyonları çekiyoruz
  const { tasks, moveTask, addTask } = useStore();

  // 2. React Hook Form Kurulumu
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
  });

  // 3. Form Gönderildiğinde Çalışacak Fonksiyon
  const onSubmit = (data) => {
    console.log("Validation Passed! New Task:", data);
    
    // Eğer store.js içinde addTask fonksiyonun varsa onu tetikler, yoksa sadece konsola yazar
    if (addTask) {
      addTask({ id: Date.now().toString(), title: data.title, description: data.description, status: 'To Do' });
    } else {
      alert("Form validation worked perfectly! Data is ready to be saved.");
    }
    reset(); // Formu temizle
  };

  const columns = ['To Do', 'In Progress', 'Done'];

  return (
    <div>
      {/* DIŞ API BİLEŞENİNİN ÇAĞRILDIĞI YER */}
      <MotivationWidget />

      {/* FORM BÖLÜMÜ BAŞLANGICI */}
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd' }}>
        <h3 style={{ marginTop: 0 }}>Add New Task</h3>
        {/* RESPONSIVE GÜNCELLEMESİ: flexWrap eklendi */}
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <input
              {...register('title')}
              placeholder="Task Title..."
              style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            {/* Hata varsa kırmızı yazıyla uyarı verir */}
            {errors.title && <span style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}>{errors.title.message}</span>}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <input
              {...register('description')}
              placeholder="Task Description..."
              style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            {errors.description && <span style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}>{errors.description.message}</span>}
          </div>

          <button type="submit" style={{ padding: '9px 15px', backgroundColor: '#1890ff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add Task
          </button>
        </form>
      </div>
      {/* FORM BÖLÜMÜ BİTİŞİ */}

      {/* KANBAN SÜTUNLARI */}
      {/* RESPONSIVE GÜNCELLEMESİ: flexWrap eklendi */}
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        {columns.map((columnStatus) => (
          <div 
            key={columnStatus} 
            style={{ 
              flex: 1, 
              minWidth: '280px', // RESPONSIVE GÜNCELLEMESİ: Mobilde ezilmemesi için min-width eklendi
              backgroundColor: '#f4f5f7', 
              padding: '15px', 
              borderRadius: '8px',
              minHeight: '300px'
            }}
          >
            <h3 style={{ borderBottom: '2px solid #ddd', paddingBottom: '10px' }}>
              {columnStatus}
            </h3>
            
            {tasks
              .filter((task) => task.status === columnStatus)
              .map((task) => (
                <div 
                  key={task.id} 
                  style={{ 
                    backgroundColor: 'white', 
                    padding: '15px', 
                    marginTop: '10px', 
                    borderRadius: '6px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                  }}
                >
                  <h4 style={{ margin: '0 0 10px 0' }}>{task.title}</h4>
                  
                  <div style={{ display: 'flex', gap: '5px' }}>
                    {columnStatus === 'To Do' && (
                      <button onClick={() => moveTask(task.id, 'In Progress')} style={{ padding: '5px', cursor: 'pointer' }}>
                        Start Work
                      </button>
                    )}
                    {columnStatus === 'In Progress' && (
                      <button onClick={() => moveTask(task.id, 'Done')} style={{ padding: '5px', cursor: 'pointer' }}>
                        Finish Task
                      </button>
                    )}
                    {columnStatus === 'Done' && (
                      <span style={{ color: 'green', fontWeight: 'bold' }}>✓ Completed</span>
                    )}
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;