import { Tabs } from '@kobalte/core/tabs'
import { useNavigate } from '@solidjs/router'
import dayjs from 'dayjs'
import { FaSolidThumbsUp, FaSolidUserGear } from 'solid-icons/fa'
import { FileField } from '@kobalte/core/file-field'
import { FiLogOut } from 'solid-icons/fi'
import { VsRefresh } from 'solid-icons/vs'
import { createEffect, createSignal, onMount } from 'solid-js'
import { Show } from 'solid-js/web'
import { Box, Button, Clickable, Column, Input, Link, Logo, Modal, ModalButton, Padding, Page, Row, Card } from '../../components/'
import { checkConnection, deleteApi, getApi, getApiMulti, getDateTime, lockData, postApi, saveNewName, saveNewPassword, saveNewSignature, securePassword, voidPopsApi, voidApi, statusPopsApi } from '../../utils/functions'
import { AiOutlineLoading3Quarters } from 'solid-icons/ai'
import { RiDocumentFileCloseFill } from 'solid-icons/ri'
import './Main.sass'
import getPassword from '../../utils/functions/getPassword'
import getListForApproval from '../../utils/functions/getListForApproval'
import { _listElectricalApplications, _listElectricalNames, _listMechanicalApplications, _listMechanicalNames, _listOccupancyApplications, _listOccupancyNames } from '../../stores/prefetch'

const PESO = import.meta.env.VITE_PESO
const ID = sessionStorage.getItem('id')!
const PUBLICIP = import.meta.env.VITE_PUBLICIP
const BACKEND = import.meta.env.VITE_BACKEND

export default () => {
  const navigate = useNavigate()
  const [file, setFile] = createSignal<File[]>()

  const [totalOp, setTotalOp] = createSignal('')
  const [assessor, setAssessor] = createSignal('')
  const [dateOp, setDateOp] = createSignal('')
  const [location, setLocation] = createSignal('')
  const [type, setType] = createSignal('')
  const [applicationId, setApplicationId] = createSignal(0)

  // const [gflgu, setGflgu] = createSignal<number[]>([])
  // const [gfdpwh, setGfdpwh] = createSignal<number[]>([])
  // const [tfbo, setTfbo] = createSignal<number[]>([])

  // const [descriptionList, setDescriptionList] = createSignal<string[]>([])
  // const [amountList, setAmountList] = createSignal<string[]>([])
  // const [dateOpList, setDateOpList] = createSignal<string[]>([])

  const [applicationListElectrical, setApplicationListElectrical] = createSignal<string[]>([])
  const [nameListElectrical, setNameListElectrical] = createSignal<string[]>([])
  const [applicationListOccupancy, setApplicationListOccupancy] = createSignal<string[]>([])
  const [nameListOccupancy, setNameListOccupancy] = createSignal<string[]>([])
  const [applicationListMechanical, setApplicationListMechanical] = createSignal<string[]>([])
  const [nameListMechanical, setNameListMechanical] = createSignal<string[]>([])

  const [errorMessage, setErrorMessage] = createSignal('')
  const [connected, setConnected] = createSignal(true)
  const [approved, setApproved] = createSignal(false)
  const [approvedApplication, setApprovedApplication] = createSignal('')

  const [employeeId, setEmployeeId] = createSignal(0)
  const [employeeName, setEmployeeName] = createSignal('')

  // const [apology, setApology] = createSignal(false)
  const [openConfig, setOpenConfig] = createSignal(false)
  const [configEncPassword, setConfigEncPassword] = createSignal('')
  const [configNewName, setConfigNewName] = createSignal('')
  const [configPassword, setConfigPassword] = createSignal('')
  const [configNewPassword, setConfigNewPassword] = createSignal('')
  const [configNewEncPassword, setConfigNewEncPassword] = createSignal('')
  const [configError, setConfigError] = createSignal('')
  const [postError, setPostError] = createSignal(false)

  const [configNotification, setConfigNotification] = createSignal(false)
  const [isIncomplete, setIsIncomplete] = createSignal(false)
  const [isLoading, setIsLoading] = createSignal(false)
  const [loadingText, setLoadingText] = createSignal('')

  // const [multipleSelect, setMultitpleSelect] = createSignal(false)
  // const [selectedApplications, setSelectedApplications] = createSignal<string[]>([])
  // const [selectedNames, setSelectedNames] = createSignal<string[]>([])
  // const [selectedLocations, setSelectedLocations] = createSignal<string[]>([])
  // const [selectedTypes, setSelectedTypes] = createSignal<string[]>([])
  // const [selectedAssessors, setSelectedAssessors] = createSignal<string[]>([])
  // const [selectedDates, setSelectedDates] = createSignal<string[]>([])
  // const [selectedTotals, setSelectedTotals] = createSignal<string[]>([])
  const [selectedApplication, setSelectedApplication] = createSignal<string>('')
  const [selectedName, setSelectedName] = createSignal<string>('')
  const [selectedLocation, setSelectedLocation] = createSignal<string>('')
  const [selectedType, setSelectedType] = createSignal<string>('')
  const [selectedAssessor, setSelectedAssessor] = createSignal<string>('')
  const [selectedDate, setSelectedDate] = createSignal<string>('')
  const [selectedTotal, setSelectedTotal] = createSignal<string>('')
  const [showDetails, setShowDetails] = createSignal(false)

  let bldgadditional = false

  const getListForApprovalElectrical = async () => {
    const prefetchedElectricalApplications = _listElectricalApplications.get()
    const prefetchedElectricalNames = _listElectricalNames.get()

    if (prefetchedElectricalApplications.length > 0) {
      setApplicationListElectrical(prefetchedElectricalApplications)
      setNameListElectrical(prefetchedElectricalNames)
      return
    }

    const [applications, names] = await getListForApproval('electrical')
    setApplicationListElectrical(applications)
    setNameListElectrical(names)
  }

  const getListForApprovalOccupancy = async () => {
    const prefetchedOccupancyApplications = _listOccupancyApplications.get()
    const prefetchedOccupancyNames = _listOccupancyNames.get()

    if (prefetchedOccupancyApplications.length > 0) {
      setApplicationListOccupancy(prefetchedOccupancyApplications)
      setNameListOccupancy(prefetchedOccupancyNames)
      return
    }

    const [applications, names] = await getListForApproval('occupancy')
    setApplicationListOccupancy(applications)
    setNameListOccupancy(names)
  }

  const getListForApprovalMechanical = async () => {
    const prefetchedMechanicalApplications = _listMechanicalApplications.get()
    const prefetchedMechanicalNames = _listMechanicalNames.get()

    if (prefetchedMechanicalApplications.length > 0) {
      setApplicationListMechanical(prefetchedMechanicalApplications)
      setNameListMechanical(prefetchedMechanicalNames)
      return
    }

    const [applications, names] = await getListForApproval('mechanical')
    setApplicationListMechanical(applications)
    setNameListMechanical(names)
  }

  const load = async (division: string) => {
    setConnected(await checkConnection())
    if (connected() === false) {
      setErrorMessage('Failed to fetch application list')
      return
    }

    setIsLoading(true)
    setLoadingText('Getting List to Approve')

    const password = await getPassword(ID)
    setConfigEncPassword(password)

    if (division === 'electrical') {
      await getListForApprovalElectrical()
    } else if (division === 'occupancy') {
      await getListForApprovalOccupancy()
    } else if (division === 'mechanical') {
      await getListForApprovalMechanical()
    } else {
      await getListForApprovalElectrical()
      await getListForApprovalOccupancy()
      await getListForApprovalMechanical()
    }
    setIsLoading(false)
  }

  const reloadExcept = async (application: string) => {
    const newApplicationListElectrical = applicationListElectrical().filter((item) => item !== application)
    const applicationIndexElectrical = applicationListElectrical().findIndex((x) => x === application)
    const newNameListElectrical = nameListElectrical()
      .map((item, index) => (index === applicationIndexElectrical ? null : item))
      .filter((item) => item !== null)

    setApplicationListElectrical(newApplicationListElectrical)
    setNameListElectrical(newNameListElectrical)

    const newApplicationListMechanical = applicationListMechanical().filter((item) => item !== application)
    const applicationIndexMechanical = applicationListMechanical().findIndex((x) => x === application)
    const newNameListMechanical = nameListMechanical()
      .map((item, index) => (index === applicationIndexMechanical ? null : item))
      .filter((item) => item !== null)

    setApplicationListMechanical(newApplicationListMechanical)
    setNameListMechanical(newNameListMechanical)

    const newApplicationListOccupancy = applicationListOccupancy().filter((item) => item !== application)
    const applicationIndexOccupancy = applicationListOccupancy().findIndex((x) => x === application)
    const newNameListOccupancy = nameListOccupancy()
      .map((item, index) => (index === applicationIndexOccupancy ? null : item))
      .filter((item) => item !== null)

    setApplicationListOccupancy(newApplicationListOccupancy)
    setNameListOccupancy(newNameListOccupancy)
  }

  const getopdetails = async (division: string, applicationNo: string) => {
    // const op = await getApiMulti(`get-opdetails-${division}`, applicationNo)
    let op: any
    if (division === 'electrical') {
      op = await getApiMulti('533b63af79c27bb782f3', applicationNo)
    } else if (division === 'mechanical') {
      op = await getApiMulti('ab0aec88a5615fd28f48', applicationNo)
    } else if (division === 'occupancy') {
      op = await getApiMulti('185caa987eba4376ba0d', applicationNo)
    }

    if (isDetailsComplete(op.result, op.result2, op.result3, op.result4, op.result5, op.result6)) {
      setIsIncomplete(false)
      setLocation(op.result[0])
      setType(op.result2[0])
      setAssessor(op.result3[0])
      const total = calculateTotal(op.result4)
      const formattedTotal = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(total)
      setTotalOp(formattedTotal)
      setDateOp(dayjs(op.result5[0]).format('MMMM DD, YYYY'))
      setApplicationId(op.result6[0])
    } else {
      setIsIncomplete(true)
    }
  }

  const getopdetailsCard = async (division: string, applicationNo: string) => {
    let op: any
    if (division === 'electrical') {
      op = await getApiMulti('94e46bde0e2a857ed33a', applicationNo)
    } else if (division === 'mechanical') {
      op = await getApiMulti('ab0aec88a5615fd28f48', applicationNo)
    } else if (division === 'occupancy') {
      op = await getApiMulti('185caa987eba4376ba0d', applicationNo)
    }

    if (isDetailsComplete(op.result, op.result2, op.result3, op.result4, op.result5, op.result6)) {
      setIsIncomplete(false)
      setSelectedApplication(applicationNo)
      setSelectedName(op.result7[0])
      setSelectedLocation(op.result[0])
      setSelectedType(op.result2[0])
      setSelectedAssessor(op.result3[0])
      const total = calculateTotal(op.result4)
      const formattedTotal = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(total)
      setSelectedTotal(formattedTotal)
      setSelectedDate(dayjs(op.result5[0]).format('MMMM DD, YYYY'))
      setApplicationId(op.result6[0])
    } else {
      setIsIncomplete(true)
    }
  }

  // const getopdetailsMultiple = async (division: string, applicationNo: string, index: number) => {
  //   // const op = await getApiMulti(`get-opdetails-${division}`, applicationNo)
  //   let op: any
  //   if (division === 'electrical') {
  //     op = await getApiMulti('533b63af79c27bb782f3', applicationNo)
  //   } else if (division === 'mechanical') {
  //     op = await getApiMulti('ab0aec88a5615fd28f48', applicationNo)
  //   } else if (division === 'occupancy') {
  //     op = await getApiMulti('185caa987eba4376ba0d', applicationNo)
  //   }

  //   if (isDetailsComplete(op.result, op.result2, op.result3, op.result4, op.result5, op.result6)) {
  //     setIsIncomplete(false)
  //     setSelectedLocations((prev) => [...prev, op.result[index]])
  //     setSelectedTypes((prev) => [...prev, op.result2[index]])
  //     setSelectedAssessors((prev) => [...prev, op.result3[index]])
  //     const total = calculateTotal(op.result4)
  //     const formattedTotal = new Intl.NumberFormat('en-US', {
  //       minimumFractionDigits: 2,
  //       maximumFractionDigits: 2,
  //     }).format(total)
  //     // setTotalOp(formattedTotal)
  //     setSelectedTotals((prev) => [...prev, formattedTotal])
  //     setDateOp(dayjs(op.result5[0]).format('MMMM DD, YYYY'))
  //     setApplicationId(op.result6[0])
  //   } else {
  //     setIsIncomplete(true)
  //   }
  // }

  const isDetailsComplete = (result: string[], result2: string[], result3: string[], result4: string[], result5: string[], result6: string[]) => {
    return result.length > 0 && result2.length > 0 && result3.length > 0 && result4.length > 0 && result5.length > 0 && result6.length > 0 ? true : false
  }

  const calculateTotal = (list: number[]) => {
    const total = list.map((item) => parseFloat(item.toString())).reduce((acc, curr) => acc + curr, 0)
    return total
  }

  const approveHandler = async (division: string, application: string) => {
    let signed: boolean = false
    let forprinting: boolean = false
    let updateOrderofpayment: boolean = false

    let popsExist: boolean = false
    let popsPaid: boolean = false

    setConnected(await checkConnection())
    if (connected() === false) {
      setErrorMessage('No Connection on Server')
      return
    }

    setIsLoading(true)
    setLoadingText('Checking POPS record')

    if (BACKEND.includes('localhost')) {
      // try {
      const status = await checkStatusPopsLocal(application)
      if (status.result > 0) popsExist = true
      if (status.result2 > 0) popsPaid = true
      // } catch {
      //   setIsLoading(false)
      // }
    } else {
      const status = await await statusPopsOp(application)
      if (status.message === 'Success') popsExist = true
      if (status.pops_paid === true) popsPaid = true
    }

    if (popsExist) {
      if (popsPaid) {
        setIsLoading(false)
        setPostError(true)
        setErrorMessage('Application Already Paid')
        return
      } else {
        if (BACKEND.includes('localhost')) {
          setLoadingText('Clearing unpaid POPS record')
          const voidOP = await voidPopsOpLocal(application)

          if (!voidOP) {
            setIsLoading(false)
            setPostError(true)
            setErrorMessage('POPS Record found but failed to void')
            return
          }
        } else {
          setLoadingText('Clearing unpaid POPS record')
          const voidOP = await voidPopsOp(application)

          if (voidOP.toUpper().includes('ERROR')) {
            setIsLoading(false)
            setPostError(true)
            setErrorMessage('POPS Record found but failed to void')
            return
          }
        }
      }
    }

    setLoadingText('Posting new record to POPS')
    await postPops(division, application)

    setLoadingText(`Approving ${application}`)
    const dataLocked = await lockOpData(division, application)

    if (dataLocked) {
      if (division === 'electrical') {
        setLoadingText(`Pushing ${application} for printing`)
        signed = await setNewStatus(division, 'ELECTRICAL ORDER OF PAYMENT APPROVED AND SIGNED', '170', 'ELECOPAPPROVEDSIGNED', 1)
        updateDocflow(division, application, 'FOR ELECTRICAL ORDER OF PAYMENT APPROVAL')
        if (!signed) return

        forprinting = await setNewStatus(division, 'FOR ELECTRICAL ORDER OF PAYMENT PRINTING', '95', 'ELECOPPRINT', 0)
        if (!forprinting) return

        updateOrderofpayment = await updateOp(division)

        if (updateOrderofpayment) {
          setLoadingText('Adding new transaction record')
          postTransaction()
          setApprovedApplication(application)
          setApproved(true)
        }
      } else if (division === 'occupancy') {
        setLoadingText('Checking for Building Additional')
        const additionalResult = await getApi('316badad46015679b94e', application)
        bldgadditional = additionalResult > 0

        signed = await setNewStatus(division, 'OCCUPANCY ORDER OF PAYMENT APPROVED AND SIGNED', '172', 'OCCOPAPPROVEDSIGNED', 1)
        updateDocflow(division, application, 'FOR OCCUPANCY RECOMMENDING APPROVAL')
        if (bldgadditional) {
          const neededToUpdate = await checkIfApprovalOccupancy(application, 'FOR ADDITIONAL ORDER OF PAYMENT RECOMMENDING APPROVAL')
          if (!neededToUpdate) updateDocflow(division, application, 'FOR ADDITIONAL ORDER OF PAYMENT RECOMMENDING APPROVAL')
        }
        if (!signed) return

        forprinting = await setNewStatus(division, 'APPROVED FOR PRINTING OF BUREAU OF FIRE AND ORDER OF PAYMENT', '23', 'OCORDEROFPAYMENT', 0)
        if (!forprinting) return

        updateOrderofpayment = await updateOp(division)

        if (updateOrderofpayment) {
          setLoadingText('Adding new transaction record')
          postTransaction()
          setApprovedApplication(application)
          setApproved(true)
        }
      } else if (division === 'mechanical') {
        setLoadingText(`Pushing ${application} for printing`)
        signed = await setNewStatus(division, 'MECHANICAL ORDER OF PAYMENT APPROVED AND SIGNED', '175', 'MECHCOPAPPROVEDSIGNED', 1)

        updateDocflow(division, application, 'FOR MECHANICAL ORDER OF PAYMENT APPROVAL')
        if (!signed) return

        forprinting = await setNewStatus(division, 'FOR MECHANICAL ORDER OF PAYMENT PRINTING', '112', 'MECHOPPRINT', 0)
        if (!forprinting) return

        updateOrderofpayment = await updateOp(division)

        if (updateOrderofpayment) {
          setLoadingText('Adding new transaction record')
          postTransaction()
          setApprovedApplication(application)
          setApproved(true)
        }
      }
    } else {
      setIsLoading(false)
      setPostError(true)
      setErrorMessage('Error on posting on POPS Server, please try again')
      return
    }
    setIsLoading(false)
  }

  // const showDetailsHandlerGroup = async (division: string, items: Array<string>) => {
  //   setMultitpleSelect(true)
  //   Promise.all(items.map((item, index) => getopdetailsMultiple(division, item, index)))
  //   setShowDetails(true)
  // }

  // const approveElectrical = async (division: string, application: string) => {
  //   let signed: boolean = false
  //   let forprinting: boolean = false
  //   let updateOrderofpayment: boolean = false

  //   await postPops(division, application)
  //   const popsResult = await checkPops(application)
  //   const lockResult = await lockOpData(division, application)

  //   if (popsResult && lockResult) {
  //     signed = await setNewStatus(division, 'ELECTRICAL ORDER OF PAYMENT APPROVED AND SIGNED', '170', 'ELECOPAPPROVEDSIGNED', 1)
  //     updateDocflow(division, application, 'FOR ELECTRICAL ORDER OF PAYMENT APPROVAL')
  //     if (!signed) return

  //     forprinting = await setNewStatus(division, 'FOR ELECTRICAL ORDER OF PAYMENT PRINTING', '95', 'ELECOPPRINT', 0)
  //     if (!forprinting) return

  //     updateOrderofpayment = await updateOp(division)

  //     if (updateOrderofpayment) {
  //       postTransaction()
  //       setApprovedApplication(application)
  //       setApproved(true)
  //     }
  //   } else {
  //     setPostError(true)
  //     setErrorMessage('Error on posting on POPS Server, please try again')
  //     return
  //   }
  // }

  const lockOpData = async (division: string, application: string) => {
    // const dataToLock = await getApi(`get-opdata-${division}`, application)
    let dataToLock
    if (division === 'electrical') {
      dataToLock = await getApi('8c72fe205d3cba3d417c', application)
    } else if (division === 'mechanical') {
      dataToLock = await getApi('60c54d25f24c9aa3c446', application)
    } else if (division === 'occupancy') {
      dataToLock = await getApi('74c13dcb597ce97f6193', application)
    }
    const lockedData = await lockData(dataToLock)
    const fixedLockedData = lockedData.replace(/\//g, '~')
    const saveLockedData = await postApi('8c019ea819-531f73875c', { data: application, data2: fixedLockedData })
    return saveLockedData
  }

  const voidPopsOp = async (application: string) => {
    const response = await voidPopsApi(application)
    return response
  }

  const voidPopsOpLocal = async (application: string) => {
    const response = await voidApi('fe377458d5-527793ef64', { data: application })
    return response
  }

  const checkStatusPopsLocal = async (application: string) => {
    const response = await getApiMulti('1431ee20d8f6a0a03c74', application)
    return response
  }

  const statusPopsOp = async (application: string) => {
    const response = await statusPopsApi(application)
    return response
  }

  const returnAssessment = async (division: string, application: string) => {
    const id = await getApplicationById(division, application)
    setApplicationId(id)
    let forassessment

    if (division === 'electrical') {
      forassessment = await setNewStatus(division, 'FOR ELECTRICAL ASSESSMENT', '88', 'ELECASSESSMENT', 0)
    } else if (division === 'occupancy') {
      forassessment = await setNewStatus(division, 'OCCUPANCY ASSESSMENT', '21', 'OCASSESSMENT', 0)
    } else if (division === 'mechanical') {
      forassessment = await setNewStatus(division, 'FOR MECHANICAL ASSESSMENT', '105', 'MECHASSESSMENT', 0)
    }
    if (!forassessment) return

    if (division === 'electrical') {
      updateDocflow(division, application, 'FOR ELECTRICAL ORDER OF PAYMENT APPROVAL')
    } else if (division === 'occupancy') {
      updateDocflow(division, application, 'FOR OCCUPANCY RECOMMENDING APPROVAL')
    } else if (division === 'mechanical') {
      updateDocflow(division, application, 'FOR MECHANICAL ORDER OF PAYMENT APPROVAL')
    }

    await deleteOrderofPayment(division, id)
    await load('all')
  }

  const getApplicationById = async (division: string, application: string) => {
    // const id = await getApi(`get-idbyapplication-${division}`, application)
    let id
    if (division === 'electrical') {
      id = await getApi('76cce54882da3d8015cf', application)
    } else if (division === 'mechanical') {
      id = await getApi('112305fae2fb0443d595', application)
    } else if (division === 'occupancy') {
      id = await getApi('1f2977b2ed8e267ab533', application)
    } else if (division === 'building') {
      id = await getApi('bbab4662f5d5054aa663', application)
    }
    return parseInt(id)
  }

  const deleteOrderofPayment = async (division: string, id: number) => {
    // const deleteOp = await deleteApi(`delete-orderofpayment-${division}`, {
    //   data: id,
    // })
    let deleteOp
    if (division === 'electrical') {
      deleteOp = await deleteApi('f78dea0eb4-35f307d3f4', {
        data: id,
      })
    } else if (division === 'mechanical') {
      deleteOp = await deleteApi('hEpqSx6rXJaIlw_kjnTIsPSQS', {
        data: id,
      })
    } else if (division === 'occupancy') {
      deleteOp = await deleteApi('f78dea0eb4-01d0dafaaa', {
        data: id,
      })
    }
    return deleteOp
  }

  const setNewStatus = async (division: string, status: string, tag: string, tagword: string, approved: number) => {
    // const today = new Date()
    const today = await getDateTime()
    const formattedDate = dayjs(today).format('YYYY-MM-DD HH:mm:ss')
    const statusid = parseInt(applicationId().toString())

    // if (division === 'electrical') {
    //   return await postApi('post-newstatus-electrical', { data: statusid, data2: formattedDate, data3: status, data4: tag, data5: tagword, data6: parseInt(approved.toString()), data7: parseInt(ID) })
    // } else if (division === 'oc') {
    //   return await postApi('post-newstatus-occupancy', { data: statusid, data2: formattedDate, data3: status, data4: tag, data5: tagword, data6: parseInt(approved.toString()), data7: parseInt(ID) })
    // }
    // return await postApi(`post-newstatus-${division}`, { data: statusid, data2: formattedDate, data3: status, data4: tag, data5: tagword, data6: parseInt(approved.toString()), data7: parseInt(ID) })

    let result: boolean
    if (division === 'electrical') {
      result = await postApi('4cd315b87a-901cde1e64', { data: statusid, data2: formattedDate, data3: status, data4: tag, data5: tagword, data6: parseInt(approved.toString()), data7: parseInt(ID) })
    } else if (division === 'mechanical') {
      result = await postApi('4cd315b87a-34b8064d45', { data: statusid, data2: formattedDate, data3: status, data4: tag, data5: tagword, data6: parseInt(approved.toString()), data7: parseInt(ID) })
    } else if (division === 'occupancy') {
      result = await postApi('4cd315b87a-8f2df1a3b4', { data: statusid, data2: formattedDate, data3: status, data4: tag, data5: tagword, data6: parseInt(approved.toString()), data7: parseInt(ID) })
    } else result = false
    return result
  }

  const updateOp = async (division: string) => {
    if (division === 'electrical') {
      return await postApi('48e0a71f62-582dfc159b', { data: parseInt(applicationId().toString()) })
    } else if (division === 'occupancy') {
      const occupancy = await postApi('48e0a71f62-9c440c5a04', { data: parseInt(applicationId().toString()) })
      if (bldgadditional) await postApi('48e0a71f62-b8a40f9b8c', { data: parseInt(applicationId().toString()) })
      return occupancy
    } else {
      return await postApi('48e0a71f62-49fa6766c9', { data: parseInt(applicationId().toString()) })
    }
  }

  const postPops = async (division: string, application: string) => {
    let response

    if (division === 'electrical') {
      response = await getApiMulti('935758ca840c20723c72', application)
    } else if (division === 'mechanical') {
      response = await getApiMulti('7cff1c47fd874ce8eefc', application)
    } else if (division === 'occupancy') {
      response = await getApiMulti('bee657d5fb112e8fade9', application)
    }

    const customerid = response.result2[0]
    const customerName = response.result3[0]
    const location = response.result4[0]
    const amountList = response.result5
    const lguList = response.result6
    const dpwhList = response.result7
    const boList = response.result8
    const codeList = response.result9

    const today = await getDateTime()
    const formattedDate = dayjs(today).format('YYYY-MM-DD')
    const formattedDatewithTime = dayjs(today).format('YYYY-MM-DD HH:mm:ss')

    if (BACKEND.includes('localhost')) {
      for (let i = 0; i < response.result.length; i++) {
        await postApi('4cd315b87a-5eac74e8cd', {
          data: application,
          data2: formattedDate,
          data3: customerid,
          data4: customerName,
          data5: location,
          data6: codeList[i],
          data7: amountList[i],
          data8: assessor(),
          data9: formattedDatewithTime,
          data10: lguList[i],
          data11: dpwhList[i],
          data12: boList[i],
          data13: PUBLICIP,
        })
      }
    } else {
      for (let i = 0; i < response.result.length; i++) {
        await postApi('4cd315b87a-dd1854c8df', {
          data: application,
          data2: formattedDate,
          data3: customerid,
          data4: customerName,
          data5: location,
          data6: codeList[i],
          data7: amountList[i],
          data8: assessor(),
          data9: formattedDatewithTime,
          data10: lguList[i],
          data11: dpwhList[i],
          data12: boList[i],
          data13: PUBLICIP,
        })
      }
    }
  }

  // const checkPops = async (application: string) => {
  //   const response = await getApi('check-popsrecord', application)
  //   const result = response

  //   return parseInt(result) > 0
  // }

  // const calculateAmounts = () => {
  //   const amounts: string[] = amountList()
  //   let gflguList: number[] = []
  //   let gfdpwhList: number[] = []
  //   let tfboList: number[] = []

  //   for (let i = 0; i < amounts.length; i++) {
  //     const gflgu = parseFloat(amounts[i]) * 0.8
  //     const gfdpwh = parseFloat(amounts[i]) * 0.05
  //     const tfbo = parseFloat(amounts[i]) * 0.15

  //     const roundedGflgu = parseFloat(gflgu.toFixed(2))
  //     const roundedGfdpwh = parseFloat(gfdpwh.toFixed(2))
  //     const roundedTfbo = parseFloat(tfbo.toFixed(2))

  //     gflguList.push(roundedGflgu)
  //     gfdpwhList.push(roundedGfdpwh)
  //     tfboList.push(roundedTfbo)
  //   }

  //   setGflgu(gflguList)
  //   setGfdpwh(gfdpwhList)
  //   setTfbo(tfboList)
  // }

  const closeNotification = async (application: string) => {
    setApproved(false)
    await reloadExcept(application)
  }

  const removeEmployee = () => {
    sessionStorage.removeItem('id')
    sessionStorage.removeItem('name')
  }

  const checkLogged = async () => {
    const idStore = sessionStorage.getItem('id')
    const nameStore = sessionStorage.getItem('name')
    setEmployeeId(parseInt(idStore!))
    setEmployeeName(nameStore!)

    if (employeeId() === 0 || employeeId().toString() === 'NaN') {
      removeEmployee()
      navigate('/', { replace: true })
      return false
    }
    return true
  }

  const deleteHeadName = async () => {
    sessionStorage.removeItem('head')
    sessionStorage.removeItem('headid')
  }

  const geteSignId = async () => {
    try {
      const response = await getApi('773ed4450f9a5809fad7', ID)
      return response
    } catch {
      return 0
    }
  }

  const postTransaction = async () => {
    const id = await geteSignId()
    const today = await getDateTime()
    const formattedDate = dayjs(today).format('YYYY-MM-DD HH:mm:ss')

    await postApi('4cd315b87a-781a6781ad', { data: parseInt(id), data2: approvedApplication(), data3: formattedDate })
  }

  const updateDocflow = async (division: string, application: string, status: string) => {
    // await postApi(`update-docflow-${division}`, { data: status, data2: application })
    if (division === 'electrical') {
      await postApi('48e0a71f62-0604d816c0', { data: status, data2: application })
    } else if (division === 'mechanical') {
      await postApi('48e0a71f62-d465ed3536', { data: status, data2: application })
    } else if (division === 'occupancy') {
      await postApi('48e0a71f62-12e025162c', { data: status, data2: application })
    }
  }

  const refresh = async (division: string) => {
    if (division === 'electrical') {
      await load('electrical')
    } else if (division === 'occupancy') {
      await load('occupancy')
    } else if (division === 'mechanical') {
      await load('mechanical')
    } else {
      await load('all')
    }
  }

  const checkIfApprovalOccupancy = async (application: string, status: string) => {
    const response = await getApi('e9b9c18b8b915066aa83', status, application)
    return response
  }

  const checkCurrentPassword = async () => {
    const encCurrentPasswordV1 = await securePassword(configPassword(), 'v1')
    const encCurrentPasswordV2 = await securePassword(configPassword(), 'v2')

    if (encCurrentPasswordV1 === configEncPassword() || encCurrentPasswordV2 === configEncPassword()) {
      if (configNewPassword() === '') {
        setConfigError('New Password not provided')
        setConfigNewEncPassword('')
      } else {
        setConfigError('')
        encryptNewPassword()
      }
    } else {
      setConfigError('Invalid Password')
      setConfigNewEncPassword('')
    }
  }

  const encryptNewPassword = async () => {
    const encNewPassword = await securePassword(configNewPassword(), 'v2')
    setConfigNewEncPassword(encNewPassword)
  }

  const convertBase64 = (blob: Blob) => {
    return new Promise((resolve, _) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(reader.result)
      reader.readAsDataURL(blob)
    })
  }

  const saveConfig = async () => {
    let base64image = ''
    if (configNewName() !== '') await saveNewName(parseInt(ID), configNewName())
    if (configNewPassword() !== '') await saveNewPassword(parseInt(ID), configNewEncPassword())

    if (file() !== undefined) {
      const blob = new Blob(file())
      const base64 = await convertBase64(blob)
      base64image = base64 as string

      await saveNewSignature(parseInt(employeeId().toString()), base64image)
    }

    setConfigNotification(true)
  }

  // const saveNewName = async (name: string) => {
  //   await postApi('update-name', {
  //     data: parseInt(ID),
  //     data2: name
  //   })
  // }

  // const saveNewPassword = async (password: string) => {
  //   await postApi('update-password', {
  //     data: parseInt(ID),
  //     data2: password
  //   })
  // }

  const logout = async () => {
    removeEmployee()
    navigate('/')
  }

  const updateHeadName = async () => {
    const response = await getApi('5a211530266757b41510')

    setEmployeeName(response!)
  }

  const closeConfig = async () => {
    await updateHeadName()
    setConfigNotification(false)
    setOpenConfig(false)

    setConfigEncPassword('')
    setConfigNewName('')
    setConfigPassword('')
    setConfigNewPassword('')
    setConfigNewEncPassword('')
    setConfigError('')
  }

  const closeInfo = async () => {
    setSelectedApplication('')
    setSelectedName('')
    setSelectedLocation('')
    setSelectedType('')
    setSelectedAssessor('')
    setSelectedTotal('')
    setSelectedDate('')
    // setApplicationId(0)

    setShowDetails(false)
  }

  onMount(async () => {
    await deleteHeadName()
    const logged = await checkLogged()

    if (logged) {
      await load('all')
    }
  })

  createEffect(() => {
    if (configPassword() !== '') {
      checkCurrentPassword()
    } else {
      checkCurrentPassword()
    }

    if (configNewPassword() !== '') {
      encryptNewPassword()
    } else {
      encryptNewPassword()
    }
  })

  return (
    <>
      <Page alignment="column">
        <Padding left={4.75} right={4.75} top={0} bottom={0}>
          <Row content="split">
            <Link to="/">
              <Row content="left" gap={2}>
                <Logo size={200} />
                <h1>OCBO e-Sign</h1>
              </Row>
            </Link>

            <Row content="left" gap={1.75}>
              <Box curved thickness={0} padding="1.25rem 2.25rem" background="#0f131d56">
                <span class="name">{employeeName()}</span>
              </Box>
              <Clickable onClick={() => setOpenConfig(true)}>
                <Row gap={0.25}>
                  <FaSolidUserGear size={20} />
                  <span>Config</span>
                </Row>
              </Clickable>
              <Clickable onClick={logout}>
                <Row gap={0.25}>
                  <FiLogOut size={20} />
                  <span>Logout</span>
                </Row>
              </Clickable>
            </Row>
          </Row>
          <Row content="center">
            <Tabs aria-label="Main navigation" class="tabs">
              <Padding top={1} bottom={0} right={0} left={0}>
                <Row>
                  <Tabs.List class="tabs__list">
                    <Tabs.Trigger class="tabs__trigger" value="building">
                      Building
                    </Tabs.Trigger>
                    <Tabs.Trigger class="tabs__trigger" value="occupancy">
                      Occupancy
                    </Tabs.Trigger>
                    <Tabs.Trigger class="tabs__trigger" value="electrical">
                      Electrical
                    </Tabs.Trigger>
                    <Tabs.Trigger class="tabs__trigger" value="mechanical">
                      Mechanical
                    </Tabs.Trigger>
                    <Tabs.Indicator class="tabs__indicator" />
                  </Tabs.List>
                </Row>
              </Padding>

              <Tabs.Content class="tabs__content" value="building">
                <Row>
                  {/*<Padding top={2} bottom={2} right={0} left={0}>
                     <h3>Ready for Approval and Signing Building Order of Payments</h3>
                  </Padding>*/}
                  <Padding top={2} bottom={0} left={0} right={0}>
                    <Box curved thickness={0} background="#602a2abf" padding="1rem 2rem">
                      <h2>Under Development</h2>
                    </Box>
                  </Padding>
                </Row>

                <Row>
                  <table class="table">
                    <thead>
                      {/* <tr>
                        <th>Application Number</th>
                        <th>Name</th>
                        <th style="text-align: center">Show Details</th>
                      </tr> */}
                    </thead>
                    <tbody></tbody>
                  </table>
                </Row>
              </Tabs.Content>
              <Tabs.Content class="tabs__content" value="occupancy">
                <Row>
                  <Padding top={2} bottom={2} right={0} left={0}>
                    {/*<h3>Ready for Approval and Signing Occupancy Order of Payments</h3>*/}

                    <Box curved thickness={0} background="#602a2abf" padding="1rem 2rem">
                      <Column>
                        <h2>Temporarily Deactivated</h2>
                        <h3>Printing has not yet been tested</h3>
                        <h5>Development and Testing have been paused to prioritize Mechanical Division</h5>
                      </Column>
                    </Box>
                  </Padding>
                </Row>

                {/*<Padding top={0} bottom={0} right={9} left={0}>
                  <Row content="right">
                    <Button label="Refresh Data" edges="curved" design="bo-primary" icon={VsRefresh} onClick={() => refresh('occupancy')}></Button>
                  </Row>
                </Padding>

                <Row>
                  <table class="table">
                    <thead>
                      <tr>
                        <th>Application Number</th>
                        <th>Name</th>
                        <th style="text-align: center">Show Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applicationListOccupancy().map((item: string, index: number) => (
                        <tr>
                          <td>{item}</td>
                          <td>{nameListOccupancy()[index]}</td>

                          <td>
                            <ModalButton
                              class="modal"
                              label="Show Details"
                              design="bo-link"
                              background="#121e2acc"
                              color="#ffffffec"
                              function={async () => {
                                await getopdetails('occupancy', item)
                              }}
                            >
                              <Padding top={0} left={2} right={2} bottom={0}>
                                <span class="modal__application-number">{item}</span>

                                <Padding top={1} left={0} right={0} bottom={0}>
                                  <section class="modal__row">
                                    <span class="modal__row__label">Name of Applicant:</span>
                                    <span class="modal__row__detail">{nameListOccupancy()[index]}</span>
                                  </section>

                                  <section class="modal__row">
                                    <span class="modal__row__label">Location:</span>
                                    <span class="modal__row__detail">{location()}</span>
                                  </section>

                                  <section class="modal__row">
                                    <span class="modal__row__label">Type:</span>
                                    <span class="modal__row__detail">{type().toUpperCase()}</span>
                                  </section>

                                  <section class="modal__row">
                                    <span class="modal__row__label">Assessed By:</span>
                                    <span class="modal__row__detail">{assessor()}</span>
                                  </section>

                                  <section class="modal__row">
                                    <span class="modal__row__label">Date Assessed:</span>
                                    <span class="modal__row__detail">{dateOp().toUpperCase()}</span>
                                  </section>

                                  <section class="modal__row">
                                    <span class="modal__row__label">Total Fee:</span>
                                    <span class="modal__row__detail__price">
                                      {PESO} {totalOp()}
                                    </span>
                                  </section>
                                </Padding>

                                <Row padding="2rem 0 0 0">
                                  <Button wide label="Approve" edges="curved" design="bo-primary" onClick={() => approveHandler('occupancy', item)}></Button>
                                  <span class="modal__cancel">Click anywhere to cancel</span>
                                </Row>
                              </Padding>
                            </ModalButton>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Row>*/}
              </Tabs.Content>
              <Tabs.Content class="tabs__content" value="electrical">
                {/*<Row>
                  <Padding top={2} bottom={2} right={0} left={0}>
                    <h3>Ready for Approval and Signing Electrical Order of Payments</h3>
                  </Padding>
                </Row>*/}

                <Padding top={1} bottom={2} right={10} left={10}>
                  <Row content="right" gap={0.5}>
                    {/*<Show when={selectedApplications().length > 0}>
                      <span class="selection-display">{selectedApplications().length} Selected</span>
                      <Button
                        label="Show Details"
                        edges="curved"
                        design="bo-outline-primary"
                        onClick={async () => {
                          await showDetailsHandlerGroup('electrical', selectedApplications())
                        }}
                      />
                    </Show>*/}
                    <Button
                      label="Refresh Data"
                      edges="curved"
                      design="bo-primary"
                      icon={VsRefresh}
                      onClick={() => {
                        refresh('electrical')
                      }}
                    />
                  </Row>
                </Padding>

                <Row>
                  <Show when={isLoading()}>
                    <Padding top={2} bottom={0} right={10} left={10}>
                      <Column gap={1}>
                        <AiOutlineLoading3Quarters class="loading-spinner" size={42} opacity={0.8} />
                        <span>{loadingText()}</span>
                      </Column>
                    </Padding>
                  </Show>
                  <Show when={!isLoading()}>
                    <Show when={applicationListElectrical().length > 0}>
                      <Row gap={1}>
                        {applicationListElectrical().map((item: string, index: number) => (
                          <Card
                            division="Electrical"
                            applicationNo={item}
                            name={nameListElectrical()[index]}
                            onClick={async () => {
                              setShowDetails(true)
                              await getopdetailsCard('electrical', item)
                            }}
                          ></Card>
                        ))}
                      </Row>

                      {/*<table class="table">
                        <thead>
                          <tr>
                            <th>Application Number</th>
                            <th>Name</th>
                            <th style="text-align: center">Show Details</th>
                          </tr>
                        </thead>
                        <tbody>
                          {applicationListElectrical().map((item: string, index: number) => (
                            <tr>
                              <td>{item}</td>
                              <td>{nameListElectrical()[index]}</td>

                              <td>
                                <ModalButton
                                  class="modal"
                                  label="Show Details"
                                  design="bo-link"
                                  background="#121e2acc"
                                  color="#ffffffec"
                                  function={async () => {
                                    await getopdetails('electrical', item)
                                  }}
                                  prefetch
                                >
                                  <Show when={isIncomplete()}>
                                    <Padding top={0} left={2} right={2} bottom={0}>
                                      <span class="modal__application-number">{item}</span>

                                      <Padding top={1} left={0} right={0} bottom={0}>
                                        <Column padding="0 0 1rem 0">
                                          <Box curved thickness={3} color="#c85656" padding="1rem">
                                            <h2 class="incomplete__error">Signing Error</h2>
                                          </Box>
                                          <h3 class="incomplete__error">Missing Data Detected</h3>
                                        </Column>

                                        <div class="incomplete">
                                          <Column>
                                            <span class="incomplete__text">Some required information is missing from the application details</span>
                                            <span class="incomplete__text">Please return to Assessment to complete the required fields</span>
                                          </Column>
                                        </div>
                                      </Padding>
                                      <Column padding="1rem 0 0 0">
                                        <Button wide label="Return to Assessment" edges="curved" design="bo-primary" onClick={() => returnAssessment('electrical', item)} />
                                        <span class="modal__cancel">Click anywhere to cancel</span>
                                      </Column>
                                    </Padding>
                                  </Show>

                                  <Show when={!isIncomplete()}>
                                    <Padding top={0} left={2} right={2} bottom={0}>
                                      <span class="modal__application-number">{item}</span>

                                      <Padding top={1} left={0} right={0} bottom={0}>
                                        <section class="modal__row">
                                          <span class="modal__row__label">Name of Applicant:</span>
                                          <span class="modal__row__detail">{nameListElectrical()[index]}</span>
                                        </section>

                                        <section class="modal__row">
                                          <span class="modal__row__label">Location:</span>
                                          <span class="modal__row__detail">{location()}</span>
                                        </section>

                                        <section class="modal__row">
                                          <span class="modal__row__label">Type:</span>
                                          <span class="modal__row__detail">{type().toUpperCase()}</span>
                                        </section>

                                        <section class="modal__row">
                                          <span class="modal__row__label">Assessed By:</span>
                                          <span class="modal__row__detail">{assessor()}</span>
                                        </section>

                                        <section class="modal__row">
                                          <span class="modal__row__label">Date Assessed:</span>
                                          <span class="modal__row__detail">{dateOp().toUpperCase()}</span>
                                        </section>

                                        <section class="modal__row">
                                          <span class="modal__row__label">Total Fee:</span>
                                          <span class="modal__row__detail__price">
                                            {PESO} {totalOp()}
                                          </span>
                                        </section>
                                      </Padding>

                                      <Column padding="2rem 0 0 0">
                                        <Button wide label="Approve" edges="curved" design="bo-primary" onClick={() => approveHandler('electrical', item)} />
                                        <span class="modal__cancel">Click anywhere to cancel</span>
                                      </Column>
                                    </Padding>
                                  </Show>
                                </ModalButton>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>*/}
                    </Show>

                    <Show when={applicationListElectrical().length === 0}>
                      <Padding top={2} bottom={0} left={0} right={0}>
                        <Box thickness={1} padding="4rem 2rem" curved color="rgba(250, 250, 250, 0.3)">
                          <Column gap={1}>
                            <RiDocumentFileCloseFill size={50} />
                            <span>No electrical applications available for approval</span>
                          </Column>
                        </Box>
                      </Padding>
                    </Show>
                  </Show>
                </Row>
              </Tabs.Content>
              <Tabs.Content class="tabs__content" value="mechanical">
                {/*<Row>
                  <Padding top={2} bottom={0} left={0} right={0}>
                    <Box curved thickness={0} background="#602a2abf" padding="1rem 2rem">
                      <h2>Under Development</h2>
                    </Box>
                  </Padding>
                </Row>*/}

                {/*<Row>
                  <Padding top={2} bottom={2} right={0} left={0}>
                    <h3>Ready for Approval and Signing Mechanical Order of Payments</h3>
                  </Padding>
                </Row>*/}

                <Padding top={1} bottom={4} right={10} left={10}>
                  <Row content="right">
                    <Button label="Refresh Data" edges="curved" design="bo-primary" icon={VsRefresh} onClick={() => refresh('mechanical')}></Button>
                  </Row>
                </Padding>

                <Row>
                  <Show when={isLoading()}>
                    <Padding top={2} bottom={0} right={10} left={10}>
                      <Column gap={1}>
                        <AiOutlineLoading3Quarters class="loading-spinner" size={42} opacity={0.8} />
                        <span>{loadingText()}</span>
                      </Column>
                    </Padding>
                  </Show>
                  <Show when={!isLoading()}>
                    <Show when={applicationListMechanical().length > 0}>
                      <table class="table">
                        <thead>
                          <tr>
                            <th>Application Number</th>
                            <th>Name</th>
                            <th style="text-align: center">Show Details</th>
                          </tr>
                        </thead>
                        <tbody>
                          {applicationListMechanical().map((item: string, index: number) => (
                            <tr>
                              <td>{item}</td>
                              <td>{nameListMechanical()[index]}</td>

                              <td>
                                <ModalButton
                                  class="modal"
                                  label="Show Details"
                                  design="bo-link"
                                  background="#121e2acc"
                                  color="#ffffffec"
                                  function={async () => {
                                    await getopdetailsCard('mechanical', item)
                                  }}
                                >
                                  <Show when={isIncomplete()}>
                                    <Padding top={0} left={2} right={2} bottom={0}>
                                      <span class="modal__application-number">{item}</span>

                                      <Padding top={1} left={0} right={0} bottom={0}>
                                        <Column padding="0 0 1rem 0">
                                          <Box curved thickness={3} color="#c85656" padding="1rem">
                                            <h2 class="incomplete__error">Signing Error</h2>
                                          </Box>
                                          <h3 class="incomplete__error">Missing Data Detected</h3>
                                        </Column>

                                        <div class="incomplete">
                                          <Column>
                                            <span class="incomplete__text">Some required information is missing from the application details</span>
                                            <span class="incomplete__text">Please return to Assessment to complete the required fields</span>
                                          </Column>
                                        </div>
                                      </Padding>
                                      <Column padding="1rem 0 0 0">
                                        <Button wide label="Return to Assessment" edges="curved" design="bo-primary" onClick={() => returnAssessment('mechanical', item)} />
                                        <span class="modal__cancel">Click anywhere to cancel</span>
                                      </Column>
                                    </Padding>
                                  </Show>

                                  <Show when={!isIncomplete()}>
                                    <Padding top={0} left={2} right={2} bottom={0}>
                                      <span class="modal__application-number">{item}</span>

                                      <Padding top={1} left={0} right={0} bottom={0}>
                                        <section class="modal__row">
                                          <span class="modal__row__label">Name of Applicant:</span>
                                          <span class="modal__row__detail">{nameListMechanical()[index]}</span>
                                        </section>

                                        <section class="modal__row">
                                          <span class="modal__row__label">Location:</span>
                                          <span class="modal__row__detail">{location()}</span>
                                        </section>

                                        <section class="modal__row">
                                          <span class="modal__row__label">Type:</span>
                                          <span class="modal__row__detail">{type().toUpperCase()}</span>
                                        </section>

                                        <section class="modal__row">
                                          <span class="modal__row__label">Assessed By:</span>
                                          <span class="modal__row__detail">{assessor()}</span>
                                        </section>

                                        <section class="modal__row">
                                          <span class="modal__row__label">Date Assessed:</span>
                                          <span class="modal__row__detail">{dateOp().toUpperCase()}</span>
                                        </section>

                                        <section class="modal__row">
                                          <span class="modal__row__label">Total Fee:</span>
                                          <span class="modal__row__detail__price">
                                            {PESO} {totalOp()}
                                          </span>
                                        </section>
                                      </Padding>

                                      <Column padding="2rem 0 0 0">
                                        <Button wide label="Approve" edges="curved" design="bo-primary" onClick={() => approveHandler('mechanical', item)} />
                                        <span class="modal__cancel">Click anywhere to cancel</span>
                                      </Column>
                                    </Padding>
                                  </Show>
                                </ModalButton>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </Show>

                    <Show when={applicationListMechanical().length === 0}>
                      <Padding top={2} bottom={0} left={0} right={0}>
                        <Box thickness={1} padding="4rem 2rem" curved color="rgba(250, 250, 250, 0.3)">
                          <Column gap={1}>
                            <RiDocumentFileCloseFill size={50} />
                            <span>No mechanical applications available for approval</span>
                          </Column>
                        </Box>
                      </Padding>
                    </Show>
                  </Show>
                </Row>
              </Tabs.Content>
            </Tabs>
          </Row>
        </Padding>
      </Page>

      {/* <div onClick={() => setApproved(false)}>
        <Modal trigger={approved()} background="#123220ff" color="#cdfbe1f0" opacity={0.8}>
          <Padding top={1} bottom={1} left={2} right={2}>
            <Column>
              <Row gap={4}>
                <FaSolidThumbsUp size={75} />
                <Box curved thickness={3} color="#cdfbe1f0" padding="1rem">
                  <span class="approval">Approved</span>
                </Box>
              </Row>
              <Row padding="2rem 0 0 0">
                <h2>{approvedApplication()}</h2>
              </Row>

              <Row>
                <span class="close-text">Click anywhere to proceed</span>
              </Row>
            </Column>
          </Padding>
        </Modal>
      </div> */}

      <div onClick={() => closeNotification(approvedApplication())}>
        <Modal trigger={approved()} background="#123220ff" color="#cdfbe1f0" opacity={0.8}>
          <Padding top={1} bottom={1} left={2} right={2}>
            <Column>
              <Row gap={4}>
                <FaSolidThumbsUp size={75} />
                <Box curved thickness={3} color="#cdfbe1f0" padding="1rem">
                  <span class="approval">Approved</span>
                </Box>
              </Row>
              <Row padding="2rem 0 0 0">
                <h2>{approvedApplication()}</h2>
              </Row>

              <Row>
                <span class="close-text">Click anywhere to proceed</span>
              </Row>
            </Column>
          </Padding>
        </Modal>
      </div>

      <div onClick={() => setConnected(true)}>
        <Modal trigger={connected() === false} background="#562020ff" color="#ffebebe6" opacity={0.8}>
          <Padding top={1} bottom={1} left={4} right={4}>
            <Column>
              <Row>
                <Box curved thickness={3} color="#ffebebe6" padding="1rem">
                  <h2>Connection Error</h2>
                </Box>
              </Row>

              <Row>
                <h3>{errorMessage()}</h3>
              </Row>

              <Row>
                <span class="close-text">Click anywhere to close</span>
              </Row>
            </Column>
          </Padding>
        </Modal>
      </div>

      <Modal trigger={openConfig()} background="#16212c" color="#ffffffed" opacity={0.8} width="40rem">
        <Padding top={1} bottom={1} left={4} right={4}>
          <section class="config">
            <div class="config__row">
              Name:
              <span>{employeeName()}</span>
            </div>

            <div class="config__edit">
              <span class="config__edit__title">Change Displayed Name</span>
              <Input value={configNewName()} onChange={setConfigNewName} placeholder="Enter new name" />
              <span class="config__edit__info">Leave blank to remain unchanged.</span>
            </div>

            <div class="config__edit">
              <span class="config__edit__title">Change Password</span>
              <Input isPassword value={configPassword()} onChange={setConfigPassword} placeholder="Enter current password" />
              <Input isPassword value={configNewPassword()} onChange={setConfigNewPassword} placeholder="Enter new password" />

              <Show when={configNewPassword().length !== 0}>
                <span style="padding: 1.75rem 0 0 0">Current Encrypted Password:</span>
                <span>{configEncPassword()}</span>

                <span style="padding: 0.75rem 0 0 0">New Encrypted Password:</span>
                <span>{configNewEncPassword()}</span>
              </Show>
            </div>

            <div class="config__edit">
              <span class="config__edit__title">Change Signature</span>
              <FileField class="filefield" maxFiles={1} onFileAccept={(data) => setFile(data)} accept=".jpg, .jpeg, .png, .webp, .avif">
                <FileField.Dropzone class="filefield__dropzone">Drag and drop or click to upload file</FileField.Dropzone>
                <FileField.HiddenInput />
                <FileField.ItemList class="filefield__itemList">
                  {() => (
                    <FileField.Item class="filefield__item">
                      <FileField.ItemPreviewImage class="filefield__itemPreviewImage" />
                      <FileField.ItemName class="filefield__itemName" />
                      <FileField.ItemSize class="filefield__itemSize" />
                      <FileField.ItemDeleteTrigger class="filefield__itemDeleteTrigger" onClick={() => setFile()}>
                        Delete
                      </FileField.ItemDeleteTrigger>
                    </FileField.Item>
                  )}
                </FileField.ItemList>
              </FileField>
            </div>

            <Show when={configError() !== ''}>
              <span class="required-config">{configError()}</span>
              <Button label="Cancel" edges="curved" design="bo-danger" onClick={() => setOpenConfig(false)} wide />
            </Show>

            <div class="config__button">
              <Show when={configError() === ''}>
                <Button label="Confirm" edges="curved" design="bo-primary" onClick={saveConfig} wide />
                <Button label="Cancel" edges="curved" design="bo-danger" onClick={() => setOpenConfig(false)} wide />
              </Show>
            </div>
          </section>
        </Padding>
      </Modal>

      <div onClick={closeConfig}>
        <Modal trigger={configNotification() === true} background="#123220ff" color="#cdfbe1f0" opacity={0.8}>
          <Padding top={1} bottom={1} left={4} right={4}>
            <Column>
              <Row gap={4}>
                <Box curved thickness={3} color="#cdfbe1f0" padding="1rem">
                  <span class="approval">Account Updated</span>
                </Box>
              </Row>

              <Row>
                <span class="close-text">Click anywhere to close</span>
              </Row>
            </Column>
          </Padding>
        </Modal>
      </div>

      <div onClick={() => setPostError(false)}>
        <Modal trigger={postError() === true} background="#562020ff" color="#ffebebe6" opacity={0.8}>
          <Padding top={1} bottom={1} left={4} right={4}>
            <Column>
              <Row>
                <Box curved thickness={3} color="#ffebebe6" padding="1rem">
                  <h2>Approval and Signing Error</h2>
                </Box>
              </Row>

              <Row>
                <h3>{errorMessage()}</h3>
              </Row>

              <Row>
                <span class="close-text">Click anywhere to close</span>
              </Row>
            </Column>
          </Padding>
        </Modal>
      </div>

      {/*<div onClick={}>
        <Modal trigger={showDetails() === true} background="#121e2acc" color="#ffffffec">*/}
      {/*<Row content="center" gap={1}>
          <For each={selectedApplications()}>
            {(item, index) => (
              <Box curved thickness={1} color="rgba(244,244,244,0.3)" background="transparent" padding="1rem">
                <Padding top={0} left={2} right={2} bottom={0}>
                  <span class="modal-card__application-number">{item}</span>

                  <Padding top={1} left={0} right={0} bottom={0}>
                    <section class="modal-card__row">
                      <span class="modal-card__row__label">Name of Applicant:</span>
                      <span class="modal-card__row__detail">{selectedNames()[index()]} </span>
                    </section>

                    <section class="modal-card__row">
                      <span class="modal-card__row__label">Location:</span>
                      <span class="modal-card__row__detail">{selectedLocations()[index()]}</span>
                    </section>

                    <section class="modal-card__row">
                      <span class="modal-card__row__label">Type:</span>
                      <span class="modal-card__row__detail">{selectedTypes()[index()].toUpperCase()}</span>
                    </section>

                    <section class="modal-card__row">
                      <span class="modal-card__row__label">Assessed By:</span>
                      <span class="modal-card__row__detail">{selectedAssessors()[index()]}</span>
                    </section>

                    <section class="modal-card__row">
                      <span class="modal-card__row__label">Date Assessed:</span>
                      <span class="modal-card__row__detail">{selectedDates()[index()].toUpperCase()}</span>
                    </section>

                    <section class="modal-card__row">
                      <span class="modal-card__row__label">Total Fee:</span>
                      <span class="modal-card__row__detail__price">
                        {PESO} {selectedTotals()[index()]}
                      </span>
                    </section>
                  </Padding>

                  <Column padding="2rem 0 0 0">
                    <Button wide label="Approve" edges="curved" design="bo-primary" onClick={() => approveHandler('electrical', item)} />
                    <span class="modal-card__cancel">Click anywhere to cancel</span>
                  </Column>
                </Padding>
              </Box>
            )}
          </For>
        </Row>*/}
      {/*</Modal>
      </div>*/}

      <div onClick={closeInfo}>
        <Modal trigger={showDetails() === true} background="#121e2acc" color="#ffffffec" width="350px">
          <Row content="center" gap={1}>
            <Box curved thickness={1} color="rgba(244,244,244,0.1)" background="transparent" padding="1rem" width="100%">
              <Padding top={0} left={2} right={2} bottom={0}>
                <Show when={selectedApplication() !== ''}>
                  <span class="modal-card__application-number">{selectedApplication()}</span>
                </Show>
                <Show when={selectedApplication() === ''}>
                  <span class="modal-card__application-number">----------</span>
                </Show>

                <Padding top={1} left={0} right={0} bottom={0}>
                  <section class="modal-card__row">
                    <span class="modal-card__row__label">Name of Applicant:</span>
                    <Show when={selectedName() !== ''}>
                      <span class="modal-card__row__detail">{selectedName()} </span>
                    </Show>
                    <Show when={selectedName() === ''}>
                      <span class="modal-card__row__detail">-------------------</span>
                    </Show>
                  </section>

                  <section class="modal-card__row">
                    <span class="modal-card__row__label">Location:</span>
                    <Show when={selectedLocation() !== ''}>
                      <span class="modal-card__row__detail">{selectedLocation()}</span>
                    </Show>
                    <Show when={selectedLocation() === ''}>
                      <span class="modal-card__row__detail">-------------------</span>
                    </Show>
                  </section>

                  <section class="modal-card__row">
                    <span class="modal-card__row__label">Type:</span>
                    <Show when={selectedType() !== ''}>
                      <span class="modal-card__row__detail">{selectedType().toUpperCase()}</span>
                    </Show>
                    <Show when={selectedType() === ''}>
                      <span class="modal-card__row__detail">-------------------</span>
                    </Show>
                  </section>

                  <section class="modal-card__row">
                    <span class="modal-card__row__label">Assessed By:</span>
                    <Show when={selectedAssessor() !== ''}>
                      <span class="modal-card__row__detail">{selectedAssessor()}</span>
                    </Show>
                    <Show when={selectedAssessor() === ''}>
                      <span class="modal-card__row__detail">-------------------</span>
                    </Show>
                  </section>

                  <section class="modal-card__row">
                    <span class="modal-card__row__label">Date Assessed:</span>
                    <Show when={selectedDate() !== ''}>
                      <span class="modal-card__row__detail">{selectedDate().toUpperCase()}</span>
                    </Show>
                    <Show when={selectedDate() === ''}>
                      <span class="modal-card__row__detail">-------------------</span>
                    </Show>
                  </section>

                  <section class="modal-card__row">
                    <span class="modal-card__row__label">Total Fee:</span>

                    <Show when={selectedTotal() !== ''}>
                      <span class="modal-card__row__detail__price">
                        {PESO} {selectedTotal()}
                      </span>
                    </Show>
                    <Show when={selectedTotal() === ''}>
                      <span class="modal-card__row__detail__price">{PESO} --.--</span>
                    </Show>
                  </section>
                </Padding>

                <Column padding="2rem 0 0 0">
                  <Show when={selectedApplication() !== ''}>
                    <Button wide label="Approve" edges="curved" design="bo-primary" onClick={() => approveHandler('electrical', selectedApplication())} />
                  </Show>
                  <Show when={selectedApplication() === ''}>
                    <span class="loading-data">Loading data, please wait</span>
                  </Show>

                  <span class="modal-card__cancel">Click anywhere to cancel</span>
                </Column>
              </Padding>
            </Box>
          </Row>
        </Modal>
      </div>
    </>
  )
}
