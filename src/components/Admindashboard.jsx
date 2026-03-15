import React, { useState, useEffect } from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';
import Footer from './Footer';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../context/AuthContext';
import api from '../lib/api';

const ADMIN_EMAIL = 'ayanboyewinner@gmail.com';

const AdminDashboard = ({
    onBack,
    onLogoClick,
}) => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('products');
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [discounts, setDiscounts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [loadingOrders, setLoadingOrders] = useState(true);
    const [loadingDiscounts, setLoadingDiscounts] = useState(true);

    const emptyDiscount = { code: '', type: 'percentage', value: '', max_uses: '', expires_at: '' };
    const [discountForm, setDiscountForm] = useState(emptyDiscount);
    const [showDiscountForm, setShowDiscountForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null); // product being edited
    const [showAddForm, setShowAddForm] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const emptyForm = {
        name: '', description: '', price: '', category: 'womens-shoes',
        image_url: '', stock: ''
    };
    const [form, setForm] = useState(emptyForm);
    const [imageUploading, setImageUploading] = useState(false);
    const [imagePreview, setImagePreview] = useState('');

    // Upload image to Supabase Storage
    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            showError('Please select an image file.');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            showError('Image must be under 5MB.');
            return;
        }

        setImageUploading(true);
        try {
            // Create unique filename
            const fileExt = file.name.split('.').pop();
            const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

            // Upload to Supabase Storage bucket 'product-images'
            const { data, error } = await supabase.storage
                .from('product-images')
                .upload(fileName, file, { cacheControl: '3600', upsert: false });

            if (error) throw error;

            // Get the public URL
            const { data: { publicUrl } } = supabase.storage
                .from('product-images')
                .getPublicUrl(fileName);

            // Set it in the form and show preview
            setForm(prev => ({ ...prev, image_url: publicUrl }));
            setImagePreview(publicUrl);
            showSuccess('✅ Image uploaded!');
        } catch (err) {
            console.error('Upload error:', err);
            showError('Image upload failed. Make sure your "product-images" bucket exists in Supabase Storage.');
        } finally {
            setImageUploading(false);
        }
    };

    // Guard: only admin can access
    const isAdmin = user && user.email === ADMIN_EMAIL;

    useEffect(() => {
        if (!isAdmin) return;
        fetchProducts();
        fetchOrders();
        fetchDiscounts();
    }, [isAdmin]);

    const showSuccess = (msg) => {
        setSuccessMsg(msg);
        setErrorMsg('');
        setTimeout(() => setSuccessMsg(''), 3000);
    };

    const showError = (msg) => {
        setErrorMsg(msg);
        setSuccessMsg('');
        setTimeout(() => setErrorMsg(''), 4000);
    };

    // Fetch all products
    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data.products);
        } catch (err) {
            showError('Failed to load products.');
        } finally {
            setLoadingProducts(false);
        }
    };

    // Fetch all orders
    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders/all');
            setOrders(res.data.orders);
        } catch (err) {
            try {
                const res = await api.get('/orders');
                setOrders(res.data.orders);
            } catch (e) {
                showError('Failed to load orders.');
            }
        } finally {
            setLoadingOrders(false);
        }
    };

    // Fetch discounts
    const fetchDiscounts = async () => {
        try {
            const res = await api.get('/discounts');
            setDiscounts(res.data.discounts);
        } catch (err) {
            console.error('Failed to load discounts');
        } finally {
            setLoadingDiscounts(false);
        }
    };

    // Create discount
    const handleCreateDiscount = async (e) => {
        e.preventDefault();
        try {
            await api.post('/discounts', {
                code: discountForm.code,
                type: discountForm.type,
                value: discountForm.value,
                max_uses: discountForm.max_uses || null,
                expires_at: discountForm.expires_at || null,
            });
            showSuccess('✅ Discount code created!');
            setDiscountForm(emptyDiscount);
            setShowDiscountForm(false);
            fetchDiscounts();
        } catch (err) {
            showError(err.response?.data?.error || 'Failed to create discount code.');
        }
    };

    // Toggle discount active/inactive
    const handleToggleDiscount = async (id) => {
        try {
            await api.put(`/discounts/${id}/toggle`);
            fetchDiscounts();
        } catch (err) {
            showError('Failed to update discount code.');
        }
    };

    // Delete discount
    const handleDeleteDiscount = async (id) => {
        if (!window.confirm('Delete this discount code?')) return;
        try {
            await api.delete(`/discounts/${id}`);
            showSuccess('✅ Discount code deleted.');
            fetchDiscounts();
        } catch (err) {
            showError('Failed to delete discount code.');
        }
    };

    // Add product
    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await api.post('/products', {
                name: form.name,
                description: form.description,
                price: parseFloat(form.price),
                category: form.category,
                image_url: form.image_url,
                stock: parseInt(form.stock) || 0,
            });
            showSuccess('✅ Product added successfully!');
            setForm(emptyForm);
            setShowAddForm(false);
            fetchProducts();
        } catch (err) {
            showError(err.response?.data?.error || 'Failed to add product.');
        }
    };

    // Update product
    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/products/${editingProduct.id}`, {
                name: form.name,
                description: form.description,
                price: parseFloat(form.price),
                category: form.category,
                image_url: form.image_url,
                stock: parseInt(form.stock) || 0,
            });
            showSuccess('✅ Product updated successfully!');
            setEditingProduct(null);
            setForm(emptyForm);
            fetchProducts();
        } catch (err) {
            showError(err.response?.data?.error || 'Failed to update product.');
        }
    };

    // Delete product
    const handleDeleteProduct = async (id) => {
        if (!window.confirm('Delete this product? This cannot be undone.')) return;
        try {
            await api.delete(`/products/${id}`);
            showSuccess('✅ Product deleted.');
            fetchProducts();
        } catch (err) {
            showError(err.response?.data?.error || 'Failed to delete product.');
        }
    };

    // Start editing a product
    const startEdit = (product) => {
        setEditingProduct(product);
        setForm({
            name: product.name,
            description: product.description || '',
            price: product.price,
            category: product.category || 'womens-shoes',
            image_url: product.image_url || '',
            stock: product.stock || 0,
        });
        setImagePreview(product.image_url || '');
        setShowAddForm(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Update order status
    const handleUpdateOrderStatus = async (orderId, status) => {
        try {
            await api.put(`/orders/${orderId}/status`, { status });
            showSuccess(`✅ Order #${orderId} updated to ${status}`);
            fetchOrders();
        } catch (err) {
            showError('Failed to update order status.');
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            paid: 'bg-green-100 text-green-800',
            shipped: 'bg-blue-100 text-blue-800',
            delivered: 'bg-purple-100 text-purple-800',
            cancelled: 'bg-red-100 text-red-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const categories = [
        'womens-shoes', 'mens-shoes', 'womens-handbags', 'mens-handbags', 'jewelry'
    ];

    if (!isAdmin) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-light tracking-widest uppercase mb-4">Access Denied</h1>
                    <p className="text-gray-500 text-sm mb-8">You don't have permission to view this page.</p>
                    <button onClick={onBack}
                        className="px-8 py-3 bg-black text-white text-sm font-medium tracking-wider uppercase hover:bg-gray-800 transition-colors">
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Navbar */}
            <header className="w-full fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
                <nav className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex-1 flex items-center gap-6">
                            <button onClick={onBack} className="text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity">
                                ← Back
                            </button>
                            <span className="text-xs font-medium tracking-wider uppercase text-gray-400 bg-black text-white px-3 py-1">
                                ADMIN
                            </span>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <button onClick={onLogoClick} className="cursor-pointer hover:opacity-70 transition-opacity">
                                <img src={logoImage} alt="Givenchy" className="w-auto h-8 md:h-10 object-contain" />
                            </button>
                        </div>
                        <div className="flex-1 flex items-center justify-end">
                            <button onClick={() => { logout(); onBack(); }}
                                className="text-sm font-medium tracking-wider uppercase hover:opacity-70 transition-opacity">
                                Logout
                            </button>
                        </div>
                    </div>
                </nav>
            </header>

            <main className="flex-1 pt-20">
                <div className="max-w-6xl mx-auto px-6 py-16">
                    <h1 className="text-4xl font-light tracking-widest uppercase text-center mb-4">
                        ADMIN DASHBOARD
                    </h1>
                    <p className="text-center text-gray-500 text-sm mb-12">
                        Welcome back, {user.fullName || user.email}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                        {[
                            { label: 'Total Products', value: products.length },
                            { label: 'Total Orders', value: orders.length },
                            { label: 'Paid Orders', value: orders.filter(o => o.status === 'paid').length },
                            { label: 'Pending Orders', value: orders.filter(o => o.status === 'pending').length },
                        ].map((stat) => (
                            <div key={stat.label} className="border border-gray-200 p-6 text-center">
                                <p className="text-3xl font-light mb-2">{stat.value}</p>
                                <p className="text-xs font-medium tracking-wider uppercase text-gray-500">{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Messages */}
                    {successMsg && (
                        <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 text-sm">
                            {successMsg}
                        </div>
                    )}
                    {errorMsg && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm">
                            {errorMsg}
                        </div>
                    )}

                    {/* Tabs */}
                    <div className="flex border-b border-gray-200 mb-10">
                        <button onClick={() => setActiveTab('products')}
                            className={`px-8 py-4 text-sm font-medium tracking-wider uppercase transition-colors ${activeTab === 'products' ? 'border-b-2 border-black text-black' : 'text-gray-500 hover:text-black'}`}>
                            Products ({products.length})
                        </button>
                        <button onClick={() => setActiveTab('orders')}
                            className={`px-8 py-4 text-sm font-medium tracking-wider uppercase transition-colors ${activeTab === 'orders' ? 'border-b-2 border-black text-black' : 'text-gray-500 hover:text-black'}`}>
                            Orders ({orders.length})
                        </button>
                        <button onClick={() => setActiveTab('analytics')}
                            className={`px-8 py-4 text-sm font-medium tracking-wider uppercase transition-colors ${activeTab === 'analytics' ? 'border-b-2 border-black text-black' : 'text-gray-500 hover:text-black'}`}>
                            Analytics
                        </button>
                        <button onClick={() => setActiveTab('discounts')}
                            className={`px-8 py-4 text-sm font-medium tracking-wider uppercase transition-colors ${activeTab === 'discounts' ? 'border-b-2 border-black text-black' : 'text-gray-500 hover:text-black'}`}>
                            Discounts ({discounts.length})
                        </button>
                    </div>

                    {/* PRODUCTS TAB */}
                    {activeTab === 'products' && (
                        <div>
                            {/* Add/Edit Form */}
                            {(showAddForm || editingProduct) && (
                                <div className="border border-black p-8 mb-10 bg-gray-50">
                                    <h2 className="text-lg font-light tracking-widest uppercase mb-8">
                                        {editingProduct ? `Editing: ${editingProduct.name}` : 'Add New Product'}
                                    </h2>
                                    <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">Product Name *</label>
                                            <input type="text" required value={form.name}
                                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                                placeholder="e.g. Luxury Black Pumps"
                                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">Category *</label>
                                            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white">
                                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">Price (USD) *</label>
                                            <input type="number" required min="0" step="0.01" value={form.price}
                                                onChange={(e) => setForm({ ...form, price: e.target.value })}
                                                placeholder="e.g. 1290"
                                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">Stock Quantity *</label>
                                            <input type="number" required min="0" value={form.stock}
                                                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                                                placeholder="e.g. 50"
                                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white" />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">Product Image</label>
                                            {(imagePreview || form.image_url) && (
                                                <div className="mb-3 relative w-32 h-32 border border-gray-200 overflow-hidden">
                                                    <img src={imagePreview || form.image_url} alt="Preview" className="w-full h-full object-cover" onError={() => setImagePreview('')} />
                                                    <button type="button" onClick={() => { setForm(prev => ({ ...prev, image_url: '' })); setImagePreview(''); }}
                                                        className="absolute top-1 right-1 w-6 h-6 bg-black text-white text-xs flex items-center justify-center hover:bg-red-600 transition-colors">✕</button>
                                                </div>
                                            )}
                                            <div className="flex items-center gap-3">
                                                <label className={`cursor-pointer flex items-center gap-2 px-5 py-3 border border-black text-black hover:bg-black hover:text-white transition-colors text-xs font-medium tracking-wider uppercase ${imageUploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                                    </svg>
                                                    {imageUploading ? 'Uploading...' : 'Upload Image'}
                                                    <input type="file" accept="image/*" onChange={handleImageUpload} disabled={imageUploading} className="hidden" />
                                                </label>
                                                <span className="text-xs text-gray-400">or</span>
                                                <input type="url" value={form.image_url}
                                                    onChange={(e) => { setForm({ ...form, image_url: e.target.value }); setImagePreview(e.target.value); }}
                                                    placeholder="Paste image URL"
                                                    className="flex-1 px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white" />
                                            </div>
                                            <p className="text-xs text-gray-400 mt-1">Upload from your device or paste a URL. Max 5MB.</p>
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">Description</label>
                                            <textarea rows={3} value={form.description}
                                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                                placeholder="Product description..."
                                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white resize-none" />
                                        </div>
                                        <div className="md:col-span-2 flex gap-4">
                                            <button type="submit"
                                                className="px-10 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm font-medium tracking-wider uppercase">
                                                {editingProduct ? 'Save Changes' : 'Add Product'}
                                            </button>
                                            <button type="button"
                                                onClick={() => { setEditingProduct(null); setShowAddForm(false); setForm(emptyForm); setImagePreview(''); }}
                                                className="px-10 py-3 border border-black text-black hover:bg-black hover:text-white transition-colors text-sm font-medium tracking-wider uppercase">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {/* Add Button */}
                            {!showAddForm && !editingProduct && (
                                <div className="mb-8">
                                    <button
                                        onClick={() => { setShowAddForm(true); setForm(emptyForm); }}
                                        className="flex items-center gap-2 px-8 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm font-medium tracking-wider uppercase"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                        </svg>
                                        Add New Product
                                    </button>
                                </div>
                            )}

                            {/* Products Table */}
                            {loadingProducts ? (
                                <p className="text-center text-gray-500 py-20 text-sm tracking-wider">Loading products...</p>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b-2 border-black">
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">ID</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Name</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Category</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Price</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Stock</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {products.map((product) => (
                                                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                                    <td className="py-4 px-4 text-gray-500">#{product.id}</td>
                                                    <td className="py-4 px-4 font-medium">{product.name}</td>
                                                    <td className="py-4 px-4 text-gray-600">{product.category}</td>
                                                    <td className="py-4 px-4">${Number(product.price).toLocaleString()}</td>
                                                    <td className="py-4 px-4">
                                                        <span className={`px-2 py-1 text-xs rounded-full ${product.stock === 0 ? 'bg-red-100 text-red-700' :
                                                            product.stock < 10 ? 'bg-yellow-100 text-yellow-700' :
                                                                'bg-green-100 text-green-700'
                                                            }`}>
                                                            {product.stock}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <div className="flex gap-3">
                                                            <button
                                                                onClick={() => startEdit(product)}
                                                                className="text-xs font-medium tracking-wider uppercase hover:underline text-blue-600"
                                                            >
                                                                Edit
                                                            </button>
                                                            <button
                                                                onClick={() => handleDeleteProduct(product.id)}
                                                                className="text-xs font-medium tracking-wider uppercase hover:underline text-red-600"
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ORDERS TAB */}
                    {activeTab === 'orders' && (
                        <div>
                            {loadingOrders ? (
                                <p className="text-center text-gray-500 py-20 text-sm tracking-wider">Loading orders...</p>
                            ) : orders.length === 0 ? (
                                <div className="text-center py-20">
                                    <p className="text-sm font-medium tracking-wider uppercase text-gray-500">No orders yet</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b-2 border-black">
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Order</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Date</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Total</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Status</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Update Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {orders.map((order) => (
                                                <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                                    <td className="py-4 px-4 font-medium">#{order.id}</td>
                                                    <td className="py-4 px-4 text-gray-500">
                                                        {new Date(order.created_at).toLocaleDateString('en-US', {
                                                            month: 'short', day: 'numeric', year: 'numeric'
                                                        })}
                                                    </td>
                                                    <td className="py-4 px-4">${Number(order.total).toLocaleString()}</td>
                                                    <td className="py-4 px-4">
                                                        <span className={`px-3 py-1 text-xs font-medium tracking-wider uppercase rounded-full ${getStatusColor(order.status)}`}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <select
                                                            value={order.status}
                                                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                                                            className="px-3 py-2 border border-gray-300 focus:outline-none focus:border-black text-xs uppercase tracking-wider bg-white"
                                                        >
                                                            <option value="pending">Pending</option>
                                                            <option value="paid">Paid</option>
                                                            <option value="shipped">Shipped</option>
                                                            <option value="delivered">Delivered</option>
                                                            <option value="cancelled">Cancelled</option>
                                                        </select>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}
                    {/* ANALYTICS TAB */}
                    {activeTab === 'analytics' && (() => {
                        const totalRevenue = orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + Number(o.total), 0);
                        const paidOrders = orders.filter(o => o.status === 'paid').length;
                        const shippedOrders = orders.filter(o => o.status === 'shipped').length;
                        const deliveredOrders = orders.filter(o => o.status === 'delivered').length;
                        const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;
                        const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

                        // Revenue by category
                        const categoryRevenue = {};
                        orders.forEach(order => {
                            order.order_items?.forEach(item => {
                                const cat = item.products?.category || 'unknown';
                                categoryRevenue[cat] = (categoryRevenue[cat] || 0) + (item.price * item.quantity);
                            });
                        });
                        const topCategory = Object.entries(categoryRevenue).sort((a, b) => b[1] - a[1])[0];

                        return (
                            <div>
                                {/* Revenue Stats */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                                    {[
                                        { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}` },
                                        { label: 'Avg Order Value', value: `$${avgOrderValue.toFixed(0)}` },
                                        { label: 'Delivered', value: deliveredOrders },
                                        { label: 'Cancelled', value: cancelledOrders },
                                    ].map(stat => (
                                        <div key={stat.label} className="border border-gray-200 p-6 text-center">
                                            <p className="text-2xl font-light mb-2">{stat.value}</p>
                                            <p className="text-xs font-medium tracking-wider uppercase text-gray-500">{stat.label}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Order Status Breakdown */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                                    <div className="border border-gray-200 p-6">
                                        <h3 className="text-sm font-medium tracking-widest uppercase mb-6">Order Status Breakdown</h3>
                                        <div className="space-y-4">
                                            {[
                                                { label: 'Pending', count: orders.filter(o => o.status === 'pending').length, color: 'bg-yellow-400' },
                                                { label: 'Paid', count: paidOrders, color: 'bg-green-400' },
                                                { label: 'Shipped', count: shippedOrders, color: 'bg-blue-400' },
                                                { label: 'Delivered', count: deliveredOrders, color: 'bg-purple-400' },
                                                { label: 'Cancelled', count: cancelledOrders, color: 'bg-red-400' },
                                            ].map(item => (
                                                <div key={item.label} className="flex items-center gap-3">
                                                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                                                    <span className="text-sm text-gray-600 flex-1">{item.label}</span>
                                                    <span className="text-sm font-medium">{item.count}</span>
                                                    <div className="w-24 bg-gray-100 h-2">
                                                        <div
                                                            className={`h-2 ${item.color}`}
                                                            style={{ width: orders.length > 0 ? `${(item.count / orders.length) * 100}%` : '0%' }}
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="border border-gray-200 p-6">
                                        <h3 className="text-sm font-medium tracking-widest uppercase mb-6">Revenue by Category</h3>
                                        {Object.keys(categoryRevenue).length === 0 ? (
                                            <p className="text-sm text-gray-400">No data yet</p>
                                        ) : (
                                            <div className="space-y-4">
                                                {Object.entries(categoryRevenue).sort((a, b) => b[1] - a[1]).map(([cat, rev]) => (
                                                    <div key={cat} className="flex items-center gap-3">
                                                        <span className="text-sm text-gray-600 flex-1 capitalize">{cat.replace(/-/g, ' ')}</span>
                                                        <span className="text-sm font-medium">${rev.toLocaleString()}</span>
                                                        <div className="w-24 bg-gray-100 h-2">
                                                            <div
                                                                className="h-2 bg-black"
                                                                style={{ width: `${(rev / Math.max(...Object.values(categoryRevenue))) * 100}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Top stat */}
                                {topCategory && (
                                    <div className="border border-black p-6 text-center">
                                        <p className="text-xs tracking-widest uppercase text-gray-500 mb-2">Best Performing Category</p>
                                        <p className="text-2xl font-light capitalize">{topCategory[0].replace(/-/g, ' ')}</p>
                                        <p className="text-sm text-gray-500 mt-1">${topCategory[1].toLocaleString()} in revenue</p>
                                    </div>
                                )}
                            </div>
                        );
                    })()}

                    {/* DISCOUNTS TAB */}
                    {activeTab === 'discounts' && (
                        <div>
                            {/* Create Form */}
                            {showDiscountForm && (
                                <div className="border border-black p-8 mb-10 bg-gray-50">
                                    <h2 className="text-lg font-light tracking-widest uppercase mb-8">Create Discount Code</h2>
                                    <form onSubmit={handleCreateDiscount} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">Code *</label>
                                            <input type="text" required value={discountForm.code}
                                                onChange={(e) => setDiscountForm({ ...discountForm, code: e.target.value.toUpperCase() })}
                                                placeholder="e.g. SAVE20"
                                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white uppercase"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">Type *</label>
                                            <select value={discountForm.type} onChange={(e) => setDiscountForm({ ...discountForm, type: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white">
                                                <option value="percentage">Percentage (e.g. 20%)</option>
                                                <option value="fixed">Fixed Amount (e.g. $50 off)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">
                                                Value * {discountForm.type === 'percentage' ? '(%)' : '($)'}
                                            </label>
                                            <input type="number" required min="1" value={discountForm.value}
                                                onChange={(e) => setDiscountForm({ ...discountForm, value: e.target.value })}
                                                placeholder={discountForm.type === 'percentage' ? 'e.g. 20' : 'e.g. 50'}
                                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">Max Uses (optional)</label>
                                            <input type="number" min="1" value={discountForm.max_uses}
                                                onChange={(e) => setDiscountForm({ ...discountForm, max_uses: e.target.value })}
                                                placeholder="Leave blank for unlimited"
                                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium tracking-wider uppercase text-gray-600 mb-2">Expiry Date (optional)</label>
                                            <input type="date" value={discountForm.expires_at}
                                                onChange={(e) => setDiscountForm({ ...discountForm, expires_at: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-black text-sm bg-white"
                                            />
                                        </div>
                                        <div className="md:col-span-2 flex gap-4">
                                            <button type="submit"
                                                className="px-10 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm font-medium tracking-wider uppercase">
                                                Create Code
                                            </button>
                                            <button type="button" onClick={() => setShowDiscountForm(false)}
                                                className="px-10 py-3 border border-black text-black hover:bg-black hover:text-white transition-colors text-sm font-medium tracking-wider uppercase">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {/* Add Button */}
                            {!showDiscountForm && (
                                <div className="mb-8">
                                    <button onClick={() => setShowDiscountForm(true)}
                                        className="flex items-center gap-2 px-8 py-3 bg-black text-white hover:bg-gray-800 transition-colors text-sm font-medium tracking-wider uppercase">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                        </svg>
                                        Create Discount Code
                                    </button>
                                </div>
                            )}

                            {/* Discounts Table */}
                            {loadingDiscounts ? (
                                <p className="text-center text-gray-500 py-20 text-sm tracking-wider">Loading discounts...</p>
                            ) : discounts.length === 0 ? (
                                <div className="text-center py-20">
                                    <p className="text-sm font-medium tracking-wider uppercase text-gray-500">No discount codes yet</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b-2 border-black">
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Code</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Type</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Value</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Uses</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Expires</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Status</th>
                                                <th className="text-left py-4 px-4 text-xs font-medium tracking-wider uppercase">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {discounts.map((discount) => (
                                                <tr key={discount.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                                    <td className="py-4 px-4 font-medium tracking-wider">{discount.code}</td>
                                                    <td className="py-4 px-4 capitalize text-gray-600">{discount.type}</td>
                                                    <td className="py-4 px-4">
                                                        {discount.type === 'percentage' ? `${discount.value}%` : `$${discount.value}`}
                                                    </td>
                                                    <td className="py-4 px-4 text-gray-600">
                                                        {discount.uses_count}{discount.max_uses ? `/${discount.max_uses}` : ''}
                                                    </td>
                                                    <td className="py-4 px-4 text-gray-600 text-xs">
                                                        {discount.expires_at ? new Date(discount.expires_at).toLocaleDateString() : '—'}
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <span className={`px-2 py-1 text-xs rounded-full font-medium ${discount.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                                                            }`}>
                                                            {discount.active ? 'Active' : 'Inactive'}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4">
                                                        <div className="flex gap-3">
                                                            <button onClick={() => handleToggleDiscount(discount.id)}
                                                                className="text-xs font-medium tracking-wider uppercase hover:underline text-blue-600">
                                                                {discount.active ? 'Deactivate' : 'Activate'}
                                                            </button>
                                                            <button onClick={() => handleDeleteDiscount(discount.id)}
                                                                className="text-xs font-medium tracking-wider uppercase hover:underline text-red-600">
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}
                </div> {/* end max-w container */}
            </main>
            <Footer />
        </div>
    );
};

export default AdminDashboard;
