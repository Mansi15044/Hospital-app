const User = require('../models/user');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const Bill = require('../models/Bill');

exports.getSystemStats = async (req, res) => {
  try {
    // =========================
    // USER & ROLE STATISTICS
    // =========================
    const totalAdmins = await User.countDocuments({ role: 'admin' });
    const totalPatients = await User.countDocuments({ role: 'patient' });
    const totalDoctors = await Doctor.countDocuments();

    // =========================
    // APPOINTMENT STATISTICS
    // =========================
    const totalAppointments = await Appointment.countDocuments();
    const pendingAppointments = await Appointment.countDocuments({ status: 'pending' });
    const completedAppointments = await Appointment.countDocuments({ status: 'completed' });

    // =========================
    // REVENUE STATISTICS
    // =========================
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [totalRevenue] = await Bill.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, amount: { $sum: "$totalAmount" } } }
    ]);

    const [todayRevenue] = await Bill.aggregate([
      {
        $match: {
          paymentStatus: 'paid',
          createdAt: { $gte: today }
        }
      },
      { $group: { _id: null, amount: { $sum: "$totalAmount" } } }
    ]);

    // =========================
    // FINAL RESPONSE
    // =========================
    res.status(200).json({
      success: true,
      message: 'System statistics fetched successfully',
      data: {
        users: {
          admins: totalAdmins,
          doctors: totalDoctors,
          patients: totalPatients
        },
        appointments: {
          total: totalAppointments,
          pending: pendingAppointments,
          completed: completedAppointments
        },
        revenue: {
          total: totalRevenue?.amount || 0,
          today: todayRevenue?.amount || 0
        }
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch system stats',
      error: error.message
    });
  }
};
