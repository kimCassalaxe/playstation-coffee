const prisma = require('../utils/prisma');

async function monthly(req,res){
  try {
    const {establishmentId, year,month}= req.params;

    const start = new Date(year,month-1,1);
    const end = new Date(year,month,1);

    const sessions = await prisma.session.findMany({
      where:{
        console:{establishmentId:parseInt(establishmentId)},
        createdAt:{gte:start,lt:end},
        status:'FINISHED'
      },
      include:{console:true}
    });
    const totalRevenue = sessions.reduce((sum,s)=> sum+ Number(s.amountPaid),0);
    const totalSessions = sessions.length;
    const totalMinutes = sessions.reduce((sum,s)=> sum + (s.durationMin || 0),0);
    res.json({
      period:`${month}/${year}`,
      totalSessions,
      totalMinutes,
      totalRevenue:totalRevenue.toFixed(2),
      sessions
    })
  } catch (error) {
    res.status(500),json({error:'erro ao rgerar relatorio!!!'});
  }
}
module.exports = {monthly}