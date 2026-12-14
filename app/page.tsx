'use client';

import { useState, FormEvent } from 'react';

// Типизация заявки
interface Request {
  id: number;
  fio: string;
  cabinet: string;
  email: string;
  category: string;
  priority: string;
  description: string;
  status: 'Новая' | 'Выполнено';
  createdAt: string;
}

export default function TechSupportPage() {
  // Состояния для формы
  const [fio, setFio] = useState('');
  const [cabinet, setCabinet] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [description, setDescription] = useState('');
  
  // Состояния для списка и фильтров
  const [requests, setRequests] = useState<Request[]>([]);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Все' | 'Новая' | 'Выполнено'>('Все');

  // Обработка отправки формы с валидацией
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Валидация согласно заданию
    if (!fio.trim() || !email.trim() || !description.trim()) {
      setError('Пожалуйста, заполните все обязательные поля.');
      return;
    }

    if (!email.includes('@')) {
      setError('Email должен содержать символ @ (например: student@example.com).');
      return;
    }

    if (description.length < 10) {
      setError('Описание проблемы должно содержать минимум 10 символов.');
      return;
    }

    // Создание новой заявки (React автоматически защищает от XSS при рендере)
    const newRequest: Request = {
      id: requests.length > 0 ? Math.max(...requests.map(r => r.id)) + 1 : 1,
      fio,
      cabinet,
      email,
      category,
      priority,
      description,
      status: 'Новая',
      createdAt: new Date().toLocaleString('ru-RU'), // Доп. задание 3
    };

    setRequests([newRequest, ...requests]);

    // Очистка формы
    setFio('');
    setCabinet('');
    setEmail('');
    setCategory('');
    setPriority('');
    setDescription('');
  };

  // Смена статуса
  const toggleStatus = (id: number) => {
    setRequests(requests.map(req => 
      req.id === id 
        ? { ...req, status: req.status === 'Новая' ? 'Выполнено' : 'Новая' } 
        : req
    ));
  };

  // Фильтрация и поиск
  const filteredRequests = requests.filter(req => {
    const matchesSearch = 
      req.fio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      statusFilter === 'Все' ? true : req.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Шапка */}
        <header className="bg-blue-700 text-white p-4 rounded-lg shadow-md flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🛠️</span>
            <h1 className="text-2xl font-bold uppercase tracking-wider">Техническая поддержка</h1>
          </div>
          <div className="text-sm opacity-80 hidden md:block">
            Пн-Пт: 8:00 - 17:00
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Форма создания заявки (Левая колонка) */}
          <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md h-fit">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-blue-600">➕</span> Создать заявку
            </h2>
            
            {error && (
              <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">ФИО <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  value={fio}
                  onChange={(e) => setFio(e.target.value)}
                  placeholder="Иванов Иван Иванович" 
                  className="mt-1 w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Кабинет</label>
                <input 
                  type="text" 
                  value={cabinet}
                  onChange={(e) => setCabinet(e.target.value)}
                  placeholder="Например: 205" 
                  className="mt-1 w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Email <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@example.com" 
                  className="mt-1 w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Категория проблемы</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  <option value="">Выберите категорию</option>
                  <option value="Не включается компьютер">Не включается компьютер</option>
                  <option value="Проблема с Интернетом">Проблема с Интернетом</option>
                  <option value="Принтер">Принтер</option>
                  <option value="Медленная работа ПК">Медленная работа ПК</option>
                  <option value="Программное обеспечение">Программное обеспечение</option>
                  <option value="Другое">Другое</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Приоритет</label>
                <select 
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="mt-1 w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  <option value="">Выберите приоритет</option>
                  <option value="Низкий">Низкий</option>
                  <option value="Средний">Средний</option>
                  <option value="Высокий">Высокий</option>
                  <option value="Критический">Критический</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Описание проблемы <span className="text-red-500">*</span></label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Подробно опишите проблему (минимум 10 символов)..." 
                  rows={4}
                  className="mt-1 w-full border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition-colors duration-200 flex justify-center items-center gap-2"
              >
                <span>✈️</span> Создать заявку
              </button>
            </form>
          </div>

          {/* Список заявок (Правая колонка) */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-blue-600">📋</span> Зарегистрированные заявки
            </h2>

            {/* Панель поиска и фильтрации */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <input 
                type="text" 
                placeholder="Поиск по ФИО, категории, описанию..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-grow border border-slate-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="border border-slate-300 rounded p-2 bg-white outline-none"
              >
                <option value="Все">Все статусы</option>
                <option value="Новая">Новые</option>
                <option value="Выполнено">Выполненные</option>
              </select>
            </div>

            {/* Сами заявки */}
            <div className="space-y-4">
              {filteredRequests.length === 0 ? (
                <div className="text-center text-slate-500 py-8">
                  Заявок не найдено.
                </div>
              ) : (
                filteredRequests.map(req => (
                  <div key={req.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2 border-b pb-2">
                      <div>
                        <span className="font-bold text-lg text-slate-800">Заявка №{req.id}</span>
                        <span className="text-sm text-slate-500 ml-4">{req.createdAt}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        req.status === 'Новая' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {req.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-700">
                      <p><strong>Пользователь:</strong> {req.fio}</p>
                      <p><strong>Кабинет:</strong> {req.cabinet || 'Не указан'}</p>
                      <p><strong>Email:</strong> {req.email}</p>
                      <p><strong>Категория:</strong> {req.category || 'Не указана'}</p>
                      <p><strong>Приоритет:</strong> {req.priority || 'Не указан'}</p>
                    </div>

                    <div className="mt-3 text-sm text-slate-700 bg-slate-50 p-2 rounded">
                      <strong>Описание:</strong> {req.description}
                    </div>

                    <div className="mt-4 flex justify-end">
                      {req.status === 'Новая' && (
                        <button 
                          onClick={() => toggleStatus(req.id)}
                          className="bg-green-500 hover:bg-green-600 text-white text-sm py-1 px-4 rounded transition-colors"
                        >
                          Выполнено
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}