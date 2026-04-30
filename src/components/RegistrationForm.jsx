import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { User, Mail, Lock, Calendar, Globe, Tag, CheckCircle2, AlertCircle } from 'lucide-react';

const validatePassword = (password) => {
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const isMinLength = password.length >= 8;

  if (!isMinLength || !hasNumber || !hasSymbol) {
    return "Password harus 8+ karakter, mengandung angka & simbol";
  }
  return true;
};

const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    mode: "onChange"
  });

  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const onSubmit = (data) => {
    // Generate a pseudo-random Mentee ID for demonstration
    const menteeId = `UX-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    
    // Display success message
    setSuccessMessage({
      name: data.fullName,
      id: menteeId
    });

    // Output formatted JSON data to console
    console.log("=== Data Registrasi Berhasil ===");
    console.log(JSON.stringify({ ...data, menteeId }, null, 2));

    // Reset form after successful submission
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-zinc-900 to-black py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-zinc-900/50 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden relative">
        
        {/* Success Toast */}
        {successMessage && (
          <div className="absolute top-0 left-0 right-0 z-50 animate-fade-in-down">
            <div className="bg-emerald-500/90 backdrop-blur-sm text-white px-6 py-4 flex items-center justify-center gap-3 shadow-lg">
              <CheckCircle2 className="w-6 h-6" />
              <div>
                <p className="font-bold text-lg">Pendaftaran Berhasil!</p>
                <p className="text-emerald-100 text-sm">Selamat bergabung {successMessage.name} (ID: {successMessage.id})</p>
              </div>
            </div>
          </div>
        )}

        <div className="p-8 sm:p-12">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-slate-400 mb-2">
              Workshop Desain Grafis UI/UX
            </h1>
            <p className="text-gray-400 text-lg">Tingkatkan skill desainmu dan bangun portfolio memukau.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* 1. Nama Lengkap */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-300 block">Nama Lengkap</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="text"
                    {...register("fullName", { required: "Nama lengkap wajib diisi" })}
                    className={`block w-full pl-10 pr-3 py-3 border ${errors.fullName ? 'border-red-500/50 focus:ring-red-500/50' : 'border-white/10 focus:ring-gray-500/50'} rounded-xl bg-zinc-800/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                    placeholder="John Doe"
                  />
                </div>
                {errors.fullName && <p className="text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.fullName.message}</p>}
              </div>

              {/* 2. Username */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-300 block">Username</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Tag className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="text"
                    {...register("username", { 
                      required: "Username wajib diisi",
                      minLength: { value: 6, message: "Username minimal 6 karakter" },
                      maxLength: { value: 20, message: "Username maksimal 20 karakter" }
                    })}
                    className={`block w-full pl-10 pr-3 py-3 border ${errors.username ? 'border-red-500/50 focus:ring-red-500/50' : 'border-white/10 focus:ring-gray-500/50'} rounded-xl bg-zinc-800/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                    placeholder="johndoe123"
                  />
                </div>
                {errors.username && <p className="text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.username.message}</p>}
              </div>

              {/* 3. Email */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-300 block">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="email"
                    {...register("email", { 
                      required: "Email wajib diisi",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Format email tidak valid"
                      }
                    })}
                    className={`block w-full pl-10 pr-3 py-3 border ${errors.email ? 'border-red-500/50 focus:ring-red-500/50' : 'border-white/10 focus:ring-gray-500/50'} rounded-xl bg-zinc-800/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                    placeholder="john@example.com"
                  />
                </div>
                {errors.email && <p className="text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.email.message}</p>}
              </div>

              {/* 4. Password */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-300 block">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="password"
                    {...register("password", { 
                      required: "Password wajib diisi",
                      validate: validatePassword
                    })}
                    className={`block w-full pl-10 pr-3 py-3 border ${errors.password ? 'border-red-500/50 focus:ring-red-500/50' : 'border-white/10 focus:ring-gray-500/50'} rounded-xl bg-zinc-800/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                    placeholder="••••••••"
                  />
                </div>
                {errors.password && <p className="text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.password.message}</p>}
              </div>

              {/* 5. Umur */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-300 block">Umur</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="number"
                    {...register("age", { 
                      required: "Umur wajib diisi",
                      min: { value: 18, message: "Peserta harus berusia antara 18-100 tahun" },
                      max: { value: 100, message: "Peserta harus berusia antara 18-100 tahun" }
                    })}
                    className={`block w-full pl-10 pr-3 py-3 border ${errors.age ? 'border-red-500/50 focus:ring-red-500/50' : 'border-white/10 focus:ring-gray-500/50'} rounded-xl bg-zinc-800/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                    placeholder="25"
                  />
                </div>
                {errors.age && <p className="text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.age.message}</p>}
              </div>

              {/* 6. Tipe Tiket */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-300 block">Tipe Tiket</label>
                <select
                  {...register("ticketType", { required: "Anda harus memilih tipe tiket" })}
                  className={`block w-full px-4 py-3 border ${errors.ticketType ? 'border-red-500/50 focus:ring-red-500/50' : 'border-white/10 focus:ring-gray-500/50'} rounded-xl bg-zinc-800/50 text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all appearance-none`}
                >
                  <option value="" disabled hidden>Pilih Tiket...</option>
                  <option value="regular" className="bg-zinc-800">Regular (Akses Workshop)</option>
                  <option value="vip" className="bg-zinc-800">VIP (+ Rekaman & Materi)</option>
                  <option value="vvip" className="bg-zinc-800">VVIP (+ Mentoring 1on1)</option>
                </select>
                {errors.ticketType && <p className="text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.ticketType.message}</p>}
              </div>

              {/* 7. Situs Web Pribadi / Portofolio */}
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium text-gray-300 block">Situs Web Pribadi / Portofolio (Opsional)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Globe className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="text"
                    {...register("websiteUrl", { 
                      pattern: {
                        value: /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/,
                        message: "Format URL tidak valid"
                      }
                    })}
                    className={`block w-full pl-10 pr-3 py-3 border ${errors.websiteUrl ? 'border-red-500/50 focus:ring-red-500/50' : 'border-white/10 focus:ring-gray-500/50'} rounded-xl bg-zinc-800/50 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                    placeholder="https://myportfolio.com"
                  />
                </div>
                {errors.websiteUrl && <p className="text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.websiteUrl.message}</p>}
              </div>

              {/* 8. Field Unik Tambahan: Alat Desain Favorit */}
              <div className="space-y-3 md:col-span-2">
                <label className="text-sm font-medium text-gray-300 block">Alat Desain Utama Anda</label>
                <div className="flex flex-wrap gap-4">
                  {['Figma', 'Adobe XD', 'Sketch', 'Lainnya'].map((tool) => (
                    <label key={tool} className="flex items-center cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input
                          type="radio"
                          value={tool}
                          {...register("favoriteTool", { required: "Pilih salah satu alat desain favorit Anda" })}
                          className="peer sr-only"
                        />
                        <div className="w-5 h-5 rounded-full border-2 border-gray-500 group-hover:border-gray-400 peer-checked:border-gray-400 peer-checked:bg-gray-400 transition-all"></div>
                      </div>
                      <span className="ml-2 text-gray-300 group-hover:text-white transition-colors">{tool}</span>
                    </label>
                  ))}
                </div>
                {errors.favoriteTool && <p className="text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.favoriteTool.message}</p>}
              </div>

              {/* 9. Syarat & Ketentuan */}
              <div className="space-y-1 md:col-span-2 pt-4 border-t border-white/10">
                <label className="flex items-start cursor-pointer group">
                  <div className="relative flex items-center justify-center mt-1">
                    <input
                      type="checkbox"
                      {...register("agreeToTerms", { required: "Anda harus menyetujui syarat dan ketentuan" })}
                      className="peer sr-only"
                    />
                    <div className="w-5 h-5 rounded border-2 border-gray-500 group-hover:border-gray-400 peer-checked:border-gray-400 peer-checked:bg-gray-400 transition-all flex items-center justify-center">
                      <svg className="w-3 h-3 text-zinc-900 opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <span className="ml-3 text-sm text-gray-400 leading-relaxed">
                    Saya menyetujui seluruh <a href="#" className="text-gray-300 hover:text-white underline">Syarat & Ketentuan</a> yang berlaku untuk mengikuti Workshop Desain Grafis UI/UX.
                  </span>
                </label>
                {errors.agreeToTerms && <p className="text-red-400 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {errors.agreeToTerms.message}</p>}
              </div>

            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                className="w-full flex items-center justify-center py-4 px-8 border border-transparent rounded-xl shadow-lg text-lg font-bold text-zinc-900 bg-gradient-to-r from-gray-200 to-gray-400 hover:from-white hover:to-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 focus:ring-offset-zinc-900 transform transition-all active:scale-[0.98]"
              >
                Daftar Sekarang
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
